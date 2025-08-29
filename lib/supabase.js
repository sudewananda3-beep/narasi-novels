import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

// Client for browser usage
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Admin client for server-side operations
export const supabaseAdmin = supabaseServiceKey 
  ? createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    })
  : null

// Database schema functions
export async function initializeDatabase() {
  const { error } = await supabaseAdmin?.rpc('create_tables_if_not_exists')
  if (error) {
    console.error('Database initialization error:', error)
    throw error
  }
}

// Novels operations
export async function getNovels(filters = {}) {
  let query = supabase
    .from('novels')
    .select(`
      *,
      author:profiles(id, name, avatar_url),
      _count:chapters(count)
    `)
    .eq('published', true)
    .order('created_at', { ascending: false })

  if (filters.category) {
    query = query.eq('category', filters.category)
  }

  if (filters.search) {
    query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`)
  }

  if (filters.limit) {
    query = query.limit(filters.limit)
  }

  const { data, error } = await query
  if (error) throw error
  return data
}

export async function getNovelBySlug(slug) {
  const { data, error } = await supabase
    .from('novels')
    .select(`
      *,
      author:profiles(id, name, avatar_url),
      chapters(id, title, slug, order_number, created_at)
    `)
    .eq('slug', slug)
    .single()

  if (error) throw error
  return data
}

export async function getChapter(novelSlug, chapterSlug) {
  const { data, error } = await supabase
    .from('chapters')
    .select(`
      *,
      novel:novels(id, title, slug, author_id)
    `)
    .eq('slug', chapterSlug)
    .eq('novels.slug', novelSlug)
    .single()

  if (error) throw error
  return data
}

// User operations
export async function getUserProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) throw error
  return data
}

export async function updateUserProfile(userId, updates) {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single()

  if (error) throw error
  return data
}

// Notifications
export async function saveNotificationSubscription(userId, subscription) {
  const { data, error } = await supabase
    .from('push_subscriptions')
    .upsert({
      user_id: userId,
      endpoint: subscription.endpoint,
      keys: subscription.keys,
      created_at: new Date().toISOString()
    })
    .select()

  if (error) throw error
  return data
}

export async function getNotificationSubscriptions(userId = null) {
  let query = supabase.from('push_subscriptions').select('*')
  
  if (userId) {
    query = query.eq('user_id', userId)
  }

  const { data, error } = await query
  if (error) throw error
  return data
}