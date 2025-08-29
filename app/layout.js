import { Inter } from 'next/font/google'
import { ClerkProvider } from '@clerk/nextjs'
import { ThemeProvider } from 'next-themes'
import { Toaster } from 'react-hot-toast'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { NotificationProvider } from '@/components/notifications/NotificationProvider'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

export const metadata = {
  title: 'Narasi Novels - Platform Novel Indonesia Terbaik',
  description: 'Baca dan tulis novel Indonesia terbaik di Narasi Novels. Platform modern dengan fitur lengkap untuk penulis dan pembaca.',
  keywords: 'novel indonesia, baca novel, tulis novel, platform novel, cerita online',
  authors: [{ name: 'Narasi Novels Team' }],
  creator: 'Narasi Novels',
  publisher: 'Narasi Novels',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'Narasi Novels - Platform Novel Indonesia Terbaik',
    description: 'Baca dan tulis novel Indonesia terbaik di Narasi Novels. Platform modern dengan fitur lengkap untuk penulis dan pembaca.',
    url: '/',
    siteName: 'Narasi Novels',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Narasi Novels - Platform Novel Indonesia Terbaik',
    description: 'Baca dan tulis novel Indonesia terbaik di Narasi Novels. Platform modern dengan fitur lengkap untuk penulis dan pembaca.',
    creator: '@narasiovels',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
}

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="id" suppressHydrationWarning>
        <body className={`${inter.className} antialiased`}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <NotificationProvider>
              <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col">
                <Header />
                <main className="flex-grow">
                  {children}
                </main>
                <Footer />
              </div>
              <Toaster
                position="bottom-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: 'var(--background)',
                    color: 'var(--foreground)',
                    border: '1px solid var(--border)',
                  },
                  success: {
                    iconTheme: {
                      primary: 'rgb(34 197 94)',
                      secondary: 'white',
                    },
                  },
                  error: {
                    iconTheme: {
                      primary: 'rgb(239 68 68)',
                      secondary: 'white',
                    },
                  },
                }}
              />
            </NotificationProvider>
          </ThemeProvider>
        </body>
      </html>
    )
  )
}
