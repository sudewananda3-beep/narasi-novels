-- Narasi Novels Database Schema
-- This file contains the complete database schema for the Narasi Novels platform

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create custom types
CREATE TYPE novel_status AS ENUM ('draft', 'ongoing', 'completed', 'hiatus', 'dropped');
CREATE TYPE user_role AS ENUM ('user', 'admin', 'moderator');
CREATE TYPE notification_type AS ENUM ('new_chapter', 'new_novel', 'comment', 'like', 'follow', 'reminder', 'system');

-- Profiles table (extends Clerk user data)
CREATE TABLE profiles (
    id TEXT PRIMARY KEY, -- Clerk user ID
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    username TEXT UNIQUE,
    bio TEXT,
    avatar_url TEXT,
    cover_image TEXT,
    location TEXT,
    website TEXT,
    social_links JSONB DEFAULT '{}',
    role user_role DEFAULT 'user',
    is_verified BOOLEAN DEFAULT FALSE,
    settings JSONB DEFAULT '{}',
    stats JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Novels table
CREATE TABLE novels (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT NOT NULL,
    content TEXT, -- For single-page novels
    cover_image TEXT,
    category TEXT NOT NULL,
    tags TEXT[] DEFAULT '{}',
    author_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    status novel_status DEFAULT 'draft',
    published BOOLEAN DEFAULT FALSE,
    mature_content BOOLEAN DEFAULT FALSE,
    allow_comments BOOLEAN DEFAULT TRUE,
    view_count INTEGER DEFAULT 0,
    like_count INTEGER DEFAULT 0,
    comment_count INTEGER DEFAULT 0,
    chapter_count INTEGER DEFAULT 0,
    word_count INTEGER DEFAULT 0,
    language TEXT DEFAULT 'id',
    metadata JSONB DEFAULT '{}',
    seo_title TEXT,
    seo_description TEXT,
    featured BOOLEAN DEFAULT FALSE,
    featured_at TIMESTAMP WITH TIME ZONE,
    published_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Chapters table
CREATE TABLE chapters (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    novel_id UUID NOT NULL REFERENCES novels(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    slug TEXT NOT NULL,
    content TEXT NOT NULL,
    summary TEXT,
    order_number INTEGER NOT NULL,
    published BOOLEAN DEFAULT FALSE,
    word_count INTEGER DEFAULT 0,
    view_count INTEGER DEFAULT 0,
    like_count INTEGER DEFAULT 0,
    comment_count INTEGER DEFAULT 0,
    published_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(novel_id, slug),
    UNIQUE(novel_id, order_number)
);

-- Comments table
CREATE TABLE comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    novel_id UUID REFERENCES novels(id) ON DELETE CASCADE,
    chapter_id UUID REFERENCES chapters(id) ON DELETE CASCADE,
    parent_id UUID REFERENCES comments(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    like_count INTEGER DEFAULT 0,
    reply_count INTEGER DEFAULT 0,
    is_edited BOOLEAN DEFAULT FALSE,
    is_pinned BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    CONSTRAINT comment_target_check CHECK (
        (novel_id IS NOT NULL AND chapter_id IS NULL) OR 
        (novel_id IS NULL AND chapter_id IS NOT NULL)
    )
);

-- Likes table (for novels, chapters, and comments)
CREATE TABLE likes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    novel_id UUID REFERENCES novels(id) ON DELETE CASCADE,
    chapter_id UUID REFERENCES chapters(id) ON DELETE CASCADE,
    comment_id UUID REFERENCES comments(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    CONSTRAINT like_target_check CHECK (
        (novel_id IS NOT NULL AND chapter_id IS NULL AND comment_id IS NULL) OR
        (novel_id IS NULL AND chapter_id IS NOT NULL AND comment_id IS NULL) OR
        (novel_id IS NULL AND chapter_id IS NULL AND comment_id IS NOT NULL)
    ),
    UNIQUE(user_id, novel_id),
    UNIQUE(user_id, chapter_id),
    UNIQUE(user_id, comment_id)
);

-- Bookmarks/Reading List
CREATE TABLE bookmarks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    novel_id UUID NOT NULL REFERENCES novels(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, novel_id)
);

-- Reading Progress
CREATE TABLE reading_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    novel_id UUID NOT NULL REFERENCES novels(id) ON DELETE CASCADE,
    chapter_id UUID REFERENCES chapters(id) ON DELETE CASCADE,
    progress_percentage DECIMAL(5,2) DEFAULT 0,
    last_read_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, novel_id)
);

-- Follows (user following authors)
CREATE TABLE follows (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    follower_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    following_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(follower_id, following_id),
    CONSTRAINT no_self_follow CHECK (follower_id != following_id)
);

-- Push notification subscriptions
CREATE TABLE push_subscriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    endpoint TEXT NOT NULL,
    keys JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, endpoint)
);

-- Notification logs
CREATE TABLE notification_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sender_id TEXT REFERENCES profiles(id) ON DELETE SET NULL,
    type notification_type NOT NULL,
    payload JSONB NOT NULL,
    target_count INTEGER DEFAULT 0,
    successful_count INTEGER DEFAULT 0,
    failed_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User notifications (in-app notifications)
CREATE TABLE user_notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    type notification_type NOT NULL,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    data JSONB DEFAULT '{}',
    read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reports (for content moderation)
CREATE TABLE reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reporter_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    reported_user_id TEXT REFERENCES profiles(id) ON DELETE CASCADE,
    novel_id UUID REFERENCES novels(id) ON DELETE CASCADE,
    chapter_id UUID REFERENCES chapters(id) ON DELETE CASCADE,
    comment_id UUID REFERENCES comments(id) ON DELETE CASCADE,
    reason TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'pending',
    reviewed_by TEXT REFERENCES profiles(id) ON DELETE SET NULL,
    reviewed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Analytics data
CREATE TABLE analytics_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT REFERENCES profiles(id) ON DELETE SET NULL,
    event_type TEXT NOT NULL,
    entity_type TEXT, -- 'novel', 'chapter', 'user', etc.
    entity_id TEXT,
    metadata JSONB DEFAULT '{}',
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Categories table (for managing categories)
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT UNIQUE NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    color TEXT DEFAULT '#3B82F6',
    icon TEXT,
    novel_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tags table
CREATE TABLE tags (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT UNIQUE NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    usage_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Novel tags junction table
CREATE TABLE novel_tags (
    novel_id UUID NOT NULL REFERENCES novels(id) ON DELETE CASCADE,
    tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (novel_id, tag_id)
);

-- Create indexes for better performance
CREATE INDEX idx_novels_author_id ON novels(author_id);
CREATE INDEX idx_novels_status ON novels(status);
CREATE INDEX idx_novels_published ON novels(published);
CREATE INDEX idx_novels_category ON novels(category);
CREATE INDEX idx_novels_created_at ON novels(created_at DESC);
CREATE INDEX idx_novels_view_count ON novels(view_count DESC);
CREATE INDEX idx_novels_like_count ON novels(like_count DESC);

CREATE INDEX idx_chapters_novel_id ON chapters(novel_id);
CREATE INDEX idx_chapters_published ON chapters(published);
CREATE INDEX idx_chapters_order_number ON chapters(novel_id, order_number);

CREATE INDEX idx_comments_novel_id ON comments(novel_id);
CREATE INDEX idx_comments_chapter_id ON comments(chapter_id);
CREATE INDEX idx_comments_user_id ON comments(user_id);
CREATE INDEX idx_comments_parent_id ON comments(parent_id);
CREATE INDEX idx_comments_created_at ON comments(created_at DESC);

CREATE INDEX idx_likes_user_id ON likes(user_id);
CREATE INDEX idx_likes_novel_id ON likes(novel_id);
CREATE INDEX idx_likes_chapter_id ON likes(chapter_id);
CREATE INDEX idx_likes_comment_id ON likes(comment_id);

CREATE INDEX idx_bookmarks_user_id ON bookmarks(user_id);
CREATE INDEX idx_reading_progress_user_id ON reading_progress(user_id);
CREATE INDEX idx_follows_follower_id ON follows(follower_id);
CREATE INDEX idx_follows_following_id ON follows(following_id);

CREATE INDEX idx_user_notifications_user_id ON user_notifications(user_id);
CREATE INDEX idx_user_notifications_read ON user_notifications(user_id, read);

CREATE INDEX idx_analytics_events_type ON analytics_events(event_type);
CREATE INDEX idx_analytics_events_created_at ON analytics_events(created_at DESC);

-- Create functions for updating counters
CREATE OR REPLACE FUNCTION update_novel_stats()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        IF TG_TABLE_NAME = 'chapters' THEN
            UPDATE novels SET 
                chapter_count = chapter_count + 1,
                word_count = word_count + COALESCE(NEW.word_count, 0),
                updated_at = NOW()
            WHERE id = NEW.novel_id;
        ELSIF TG_TABLE_NAME = 'likes' AND NEW.novel_id IS NOT NULL THEN
            UPDATE novels SET like_count = like_count + 1 WHERE id = NEW.novel_id;
        ELSIF TG_TABLE_NAME = 'comments' AND NEW.novel_id IS NOT NULL THEN
            UPDATE novels SET comment_count = comment_count + 1 WHERE id = NEW.novel_id;
        END IF;
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        IF TG_TABLE_NAME = 'chapters' THEN
            UPDATE novels SET 
                chapter_count = chapter_count - 1,
                word_count = word_count - COALESCE(OLD.word_count, 0),
                updated_at = NOW()
            WHERE id = OLD.novel_id;
        ELSIF TG_TABLE_NAME = 'likes' AND OLD.novel_id IS NOT NULL THEN
            UPDATE novels SET like_count = like_count - 1 WHERE id = OLD.novel_id;
        ELSIF TG_TABLE_NAME = 'comments' AND OLD.novel_id IS NOT NULL THEN
            UPDATE novels SET comment_count = comment_count - 1 WHERE id = OLD.novel_id;
        END IF;
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Create triggers
CREATE TRIGGER trigger_update_novel_stats_chapters
    AFTER INSERT OR DELETE ON chapters
    FOR EACH ROW EXECUTE FUNCTION update_novel_stats();

CREATE TRIGGER trigger_update_novel_stats_likes
    AFTER INSERT OR DELETE ON likes
    FOR EACH ROW EXECUTE FUNCTION update_novel_stats();

CREATE TRIGGER trigger_update_novel_stats_comments
    AFTER INSERT OR DELETE ON comments
    FOR EACH ROW EXECUTE FUNCTION update_novel_stats();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at triggers
CREATE TRIGGER trigger_profiles_updated_at
    BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_novels_updated_at
    BEFORE UPDATE ON novels
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_chapters_updated_at
    BEFORE UPDATE ON chapters
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_comments_updated_at
    BEFORE UPDATE ON comments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert default categories
INSERT INTO categories (name, slug, description, color) VALUES
('Romance', 'romance', 'Cerita tentang cinta dan hubungan romantis', '#EC4899'),
('Drama', 'drama', 'Cerita dengan konflik emosional yang mendalam', '#8B5CF6'),
('Misteri', 'misteri', 'Cerita penuh teka-teki dan suspense', '#6B7280'),
('Fantasy', 'fantasy', 'Cerita dengan elemen magis dan dunia fantasi', '#10B981'),
('Sci-Fi', 'sci-fi', 'Cerita fiksi ilmiah dan teknologi masa depan', '#3B82F6'),
('Horror', 'horror', 'Cerita menakutkan dan menegangkan', '#EF4444'),
('Komedi', 'komedi', 'Cerita lucu dan menghibur', '#F59E0B'),
('Slice of Life', 'slice-of-life', 'Cerita kehidupan sehari-hari yang realistis', '#14B8A6'),
('Action', 'action', 'Cerita penuh aksi dan petualangan', '#F97316'),
('Thriller', 'thriller', 'Cerita menegangkan dengan plot twist', '#7C3AED');

-- Insert popular tags
INSERT INTO tags (name, slug) VALUES
('cinta', 'cinta'),
('persahabatan', 'persahabatan'),
('keluarga', 'keluarga'),
('sekolah', 'sekolah'),
('kuliah', 'kuliah'),
('kerja', 'kerja'),
('petualangan', 'petualangan'),
('misteri', 'misteri'),
('supernatural', 'supernatural'),
('komedi', 'komedi'),
('drama', 'drama'),
('romantis', 'romantis'),
('sedih', 'sedih'),
('mengharukan', 'mengharukan'),
('inspiratif', 'inspiratif');

-- Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE novels ENABLE ROW LEVEL SECURITY;
ALTER TABLE chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE reading_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE follows ENABLE ROW LEVEL SECURITY;
ALTER TABLE push_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_notifications ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
-- Profiles: Users can read all profiles but only update their own
CREATE POLICY "Public profiles are viewable by everyone" ON profiles
    FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile" ON profiles
    FOR INSERT WITH CHECK (auth.uid()::text = id);

CREATE POLICY "Users can update their own profile" ON profiles
    FOR UPDATE USING (auth.uid()::text = id);

-- Novels: Published novels are viewable by everyone, users can manage their own
CREATE POLICY "Published novels are viewable by everyone" ON novels
    FOR SELECT USING (published = true OR auth.uid()::text = author_id);

CREATE POLICY "Users can insert their own novels" ON novels
    FOR INSERT WITH CHECK (auth.uid()::text = author_id);

CREATE POLICY "Users can update their own novels" ON novels
    FOR UPDATE USING (auth.uid()::text = author_id);

CREATE POLICY "Users can delete their own novels" ON novels
    FOR DELETE USING (auth.uid()::text = author_id);

-- Similar policies for other tables...
-- (Additional RLS policies would be added based on specific requirements)