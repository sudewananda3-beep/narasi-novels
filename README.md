# 📚 Narasi Novels - Platform Novel Indonesia Terbaik

![Narasi Novels](https://img.shields.io/badge/Narasi-Novels-blue?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.1-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwind-css)

Platform modern untuk membaca dan menulis novel Indonesia dengan fitur lengkap seperti autentikasi, database real-time, CMS, dan notifikasi push.

## ✨ Fitur Utama

### 🔐 Autentikasi & Manajemen User
- **Clerk Authentication** - Autentikasi yang aman dan mudah
- **Role-based Access Control** - User, Author, Admin roles
- **Profile Management** - Kelola profil dan preferensi
- **Social Login** - Login dengan Google, GitHub, dll.

### 📖 Sistem Novel & Chapter
- **Rich Text Editor** - Editor WYSIWYG untuk menulis
- **Chapter Management** - Organisasi chapter yang terstruktur
- **Draft & Publish System** - Simpan draft dan publikasi
- **Categories & Tags** - Kategorisasi dan tagging yang fleksibel
- **Cover Upload** - Upload dan manage cover novel
- **Reading Progress** - Track progress pembacaan

### 💬 Interaksi Sosial
- **Comments System** - Komentar dengan reply dan like
- **Like & Bookmark** - Like novel dan simpan ke reading list
- **Follow System** - Follow penulis favorit
- **Rating & Reviews** - Sistem rating dan review

### 🔔 Notifikasi Real-time
- **Web Push Notifications** - Notifikasi browser native
- **Chapter Updates** - Notifikasi chapter baru
- **Comment Notifications** - Notifikasi komentar baru
- **Follow Notifications** - Update dari penulis yang difollow

### 📊 Analytics & Dashboard
- **Author Dashboard** - Dashboard lengkap untuk penulis
- **Reading Statistics** - Statistik pembacaan
- **Performance Metrics** - Views, likes, comments tracking
- **Revenue Tracking** - (Future feature)

### 🎨 UI/UX Modern
- **Responsive Design** - Mobile-first design
- **Dark/Light Mode** - Toggle tema gelap/terang
- **Progressive Web App** - Installable PWA
- **Smooth Animations** - Framer Motion animations
- **Accessibility** - WCAG compliant

### ⚡ Performance & SEO
- **Server-Side Rendering** - Next.js App Router
- **Image Optimization** - Optimized images
- **SEO Optimized** - Meta tags, sitemap, structured data
- **Fast Loading** - Optimized performance
- **Offline Support** - Service Worker untuk offline reading

## 🚀 Tech Stack

### Frontend
- **Framework**: Next.js 15.5 (App Router)
- **UI Library**: React 19.1
- **Styling**: Tailwind CSS 4.0
- **Components**: Headless UI, Heroicons
- **Animations**: Framer Motion
- **Forms**: React Hook Form
- **State Management**: Zustand (optional)

### Backend & Database
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Clerk
- **File Storage**: Supabase Storage
- **Real-time**: Supabase Realtime

### Notifications & PWA
- **Push Notifications**: Web Push API
- **Service Worker**: Custom SW for offline support
- **PWA**: Full PWA support with manifest

### Development & Deployment
- **Language**: JavaScript/TypeScript ready
- **Linting**: ESLint
- **Formatting**: Prettier
- **Deployment**: Vercel (recommended)

## 📋 Prerequisites

Sebelum memulai, pastikan Anda memiliki:

- **Node.js** 18.17 atau lebih baru
- **npm** atau **yarn** atau **pnpm**
- **Git**
- Akun **Supabase** (gratis)
- Akun **Clerk** (gratis)

## 🛠️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/narasi-novels.git
cd narasi-novels
```

### 2. Install Dependencies

```bash
npm install
# atau
yarn install
# atau
pnpm install
```

### 3. Setup Environment Variables

Copy file `.env.example` ke `.env.local`:

```bash
cp .env.example .env.local
```

Isi environment variables di `.env.local`:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
CLERK_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

# Web Push Notifications
VAPID_PUBLIC_KEY=your-vapid-public-key
VAPID_PRIVATE_KEY=your-vapid-private-key
VAPID_SUBJECT=mailto:your-email@example.com

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Setup Supabase Database

1. **Buat project baru** di [Supabase](https://supabase.com)
2. **Jalankan SQL schema** dari file `supabase/schema.sql`
3. **Setup Row Level Security (RLS)** sesuai kebutuhan
4. **Dapatkan API keys** dari Supabase dashboard

### 5. Setup Clerk Authentication

1. **Buat project baru** di [Clerk](https://clerk.com)
2. **Konfigurasi providers** (Email, Google, GitHub, dll.)
3. **Setup webhooks** untuk sync user data ke Supabase
4. **Dapatkan API keys** dari Clerk dashboard

### 6. Generate VAPID Keys untuk Push Notifications

```bash
npx web-push generate-vapid-keys
```

Masukkan keys yang dihasilkan ke environment variables.

### 7. Run Development Server

```bash
npm run dev
# atau
yarn dev
# atau
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## 📁 Struktur Project

```
narasi-novels/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── novels/              # Novel CRUD operations
│   │   └── notifications/       # Push notifications
│   ├── dashboard/               # User dashboard
│   ├── novels/                  # Novel pages
│   │   ├── create/             # Create novel page
│   │   └── [slug]/             # Dynamic novel pages
│   ├── globals.css             # Global styles
│   ├── layout.js               # Root layout
│   └── page.js                 # Home page
├── components/                   # Reusable components
│   ├── ui/                     # Base UI components
│   ├── layout/                 # Layout components
│   ├── novels/                 # Novel-specific components
│   └── notifications/          # Notification components
├── lib/                         # Utility libraries
│   ├── supabase.js             # Supabase client & helpers
│   ├── webpush.js              # Web push utilities
│   └── utils.js                # General utilities
├── public/                      # Static assets
│   ├── icons/                  # PWA icons
│   ├── sw.js                   # Service worker
│   ├── manifest.json           # PWA manifest
│   └── offline.html            # Offline page
├── supabase/                    # Supabase configuration
│   └── schema.sql              # Database schema
├── middleware.js                # Next.js middleware (Clerk)
├── tailwind.config.js          # Tailwind configuration
└── package.json                # Dependencies
```

## 🎯 Penggunaan

### Untuk Pembaca

1. **Registrasi/Login** menggunakan email atau social login
2. **Jelajahi novel** berdasarkan kategori atau pencarian
3. **Baca novel** dengan reading progress tracking
4. **Bookmark novel** favorit ke reading list
5. **Like dan komentar** pada novel dan chapter
6. **Follow penulis** untuk mendapat update terbaru
7. **Aktifkan notifikasi** untuk update real-time

### Untuk Penulis

1. **Akses dashboard** setelah login
2. **Buat novel baru** dengan editor rich text
3. **Tambah chapter** secara bertahap
4. **Kelola draft** sebelum publikasi
5. **Pantau statistik** views, likes, comments
6. **Interaksi dengan pembaca** melalui comments
7. **Kirim notifikasi** untuk chapter baru

### Untuk Admin

1. **Moderasi konten** yang dilaporkan
2. **Kelola user** dan permissions
3. **Analytics platform** untuk insights
4. **Broadcast notifications** ke semua user
5. **Manage categories** dan tags

## 🔧 Konfigurasi

### Database Schema

Database menggunakan PostgreSQL dengan tabel utama:
- `profiles` - Data user yang diperluas dari Clerk
- `novels` - Data novel dengan metadata lengkap
- `chapters` - Chapter novel dengan konten
- `comments` - Sistem komentar berjenjang
- `likes` - Like untuk novel, chapter, dan komentar
- `bookmarks` - Reading list user
- `follows` - Follow system antar user
- `push_subscriptions` - Subscription notifikasi push

### Push Notifications

Sistem notifikasi menggunakan Web Push API dengan VAPID keys:
- **Service Worker** untuk handle notifikasi
- **Background sync** untuk offline actions
- **Custom notification templates** untuk berbagai event
- **Click handling** untuk navigation

### PWA Configuration

Aplikasi fully PWA-ready dengan:
- **App manifest** dengan icons dan shortcuts
- **Service worker** untuk caching dan offline
- **Installable** di desktop dan mobile
- **Offline page** untuk konten yang tidak tersedia

## 🚀 Deployment

### Vercel (Recommended)

1. **Push code** ke GitHub repository
2. **Import project** di Vercel dashboard
3. **Set environment variables** di Vercel settings
4. **Deploy** otomatis dari main branch

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

1. **Connect repository** di Netlify dashboard
2. **Set build command**: `npm run build`
3. **Set publish directory**: `out` (jika menggunakan static export)
4. **Set environment variables**

### Docker

```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

## 🧪 Testing

```bash
# Run tests
npm run test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## 📈 Performance Optimization

### Built-in Optimizations
- **Next.js Image Optimization** untuk gambar
- **Automatic code splitting** per page
- **Tree shaking** untuk bundle size
- **Static generation** untuk pages yang sesuai

### Custom Optimizations
- **Lazy loading** untuk components berat
- **Virtual scrolling** untuk list panjang
- **Image compression** untuk uploads
- **CDN caching** untuk assets

## 🔒 Security

### Authentication
- **Clerk** handles secure authentication
- **JWT tokens** untuk API authorization
- **Row Level Security** di Supabase

### Data Protection
- **HTTPS enforced** di production
- **Input sanitization** untuk user content
- **XSS protection** dengan CSP headers
- **Rate limiting** untuk API endpoints

## 🤝 Contributing

1. **Fork** repository
2. **Create feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open Pull Request**

### Development Guidelines

- Gunakan **conventional commits**
- Tulis **tests** untuk fitur baru
- Update **documentation** jika perlu
- Follow **code style** dengan ESLint/Prettier

## 📝 API Documentation

### Novel Endpoints

```javascript
// Get all novels
GET /api/novels?category=romance&search=query&limit=20

// Create new novel
POST /api/novels
{
  "title": "Novel Title",
  "description": "Novel description",
  "category": "Romance",
  "tags": ["cinta", "drama"]
}

// Get novel by slug
GET /api/novels/[slug]

// Update novel
PUT /api/novels/[slug]

// Delete novel
DELETE /api/novels/[slug]
```

### Notification Endpoints

```javascript
// Subscribe to notifications
POST /api/notifications/subscribe
{
  "subscription": {
    "endpoint": "...",
    "keys": { "p256dh": "...", "auth": "..." }
  }
}

// Send notification
POST /api/notifications/send
{
  "type": "new_chapter",
  "payload": {
    "novelTitle": "Novel Title",
    "chapterTitle": "Chapter 1",
    "url": "/novels/novel-slug/chapter-1"
  }
}
```

## 🐛 Troubleshooting

### Common Issues

**1. Environment Variables tidak terbaca**
```bash
# Pastikan file .env.local ada dan format benar
cp .env.example .env.local
```

**2. Supabase connection error**
```bash
# Cek URL dan API keys di Supabase dashboard
# Pastikan RLS policies sudah di-setup dengan benar
```

**3. Clerk authentication tidak bekerja**
```bash
# Cek publishable key dan secret key
# Pastikan domain sudah ditambahkan di Clerk dashboard
```

**4. Push notifications tidak bekerja**
```bash
# Generate VAPID keys baru
npx web-push generate-vapid-keys

# Pastikan service worker ter-register dengan benar
```

### Debug Mode

```bash
# Enable debug logging
DEBUG=* npm run dev

# Next.js debug
DEBUG=next:* npm run dev
```

## 📊 Analytics & Monitoring

### Built-in Analytics
- **User engagement** metrics
- **Novel performance** tracking
- **Reading patterns** analysis
- **Notification effectiveness**

### External Integration
- **Google Analytics** untuk web analytics
- **Sentry** untuk error monitoring
- **LogRocket** untuk user sessions
- **Vercel Analytics** untuk performance

## 🔄 Updates & Maintenance

### Regular Maintenance
- **Update dependencies** secara berkala
- **Monitor security** advisories
- **Backup database** secara rutin
- **Performance monitoring** dan optimization

### Version Updates
```bash
# Check for updates
npm outdated

# Update dependencies
npm update

# Update major versions carefully
npm install package@latest
```

## 📞 Support

### Documentation
- **README.md** - Setup dan overview
- **API docs** - Endpoint documentation
- **Component docs** - UI component guide

### Community
- **GitHub Issues** - Bug reports dan feature requests
- **Discussions** - Community discussions
- **Discord** - Real-time chat support

### Contact
- **Email**: support@narasiovels.com
- **Twitter**: [@narasiovels](https://twitter.com/narasiovels)
- **Website**: [narasiovels.com](https://narasiovels.com)

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Supabase](https://supabase.com/) - Backend as a Service
- [Clerk](https://clerk.com/) - Authentication
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Heroicons](https://heroicons.com/) - Icon library
- [Framer Motion](https://framer.com/motion/) - Animation library

---

**Dibuat dengan ❤️ untuk komunitas penulis dan pembaca Indonesia**

![Made with Love](https://img.shields.io/badge/Made%20with-❤️-red?style=for-the-badge)