'use client'

import { useState, useEffect } from 'react'
import { useUser } from '@clerk/nextjs'
import { useNotifications } from '@/components/notifications/NotificationProvider'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { LoadingSpinner } from '@/components/ui/Loading'
import Link from 'next/link'
import {
  BookOpenIcon,
  PencilIcon,
  EyeIcon,
  HeartIcon,
  BellIcon,
  PlusIcon,
  ChartBarIcon,
  UserGroupIcon,
  ClockIcon
} from '@heroicons/react/24/outline'

// Mock data - replace with actual API calls
const mockUserStats = {
  novels: 5,
  chapters: 23,
  totalViews: 15420,
  totalLikes: 892,
  followers: 156,
  following: 89
}

const mockUserNovels = [
  {
    id: 1,
    title: 'Jejak Langkah di Atas Awan',
    slug: 'jejak-langkah-di-atas-awan',
    status: 'ongoing',
    published: true,
    chapters: 8,
    views: 15420,
    likes: 892,
    comments: 234,
    lastUpdated: '2024-01-15T10:30:00Z'
  },
  {
    id: 2,
    title: 'Misteri Kota Tua',
    slug: 'misteri-kota-tua',
    status: 'draft',
    published: false,
    chapters: 3,
    views: 0,
    likes: 0,
    comments: 0,
    lastUpdated: '2024-01-10T14:20:00Z'
  }
]

const mockRecentActivity = [
  {
    id: 1,
    type: 'chapter_published',
    title: 'Chapter 8 "Puncak Gunung" dipublikasikan',
    novel: 'Jejak Langkah di Atas Awan',
    timestamp: '2024-01-15T10:30:00Z'
  },
  {
    id: 2,
    type: 'comment_received',
    title: 'Komentar baru dari @pembaca123',
    novel: 'Jejak Langkah di Atas Awan',
    timestamp: '2024-01-14T16:45:00Z'
  },
  {
    id: 3,
    type: 'like_received',
    title: '5 like baru diterima',
    novel: 'Jejak Langkah di Atas Awan',
    timestamp: '2024-01-14T12:20:00Z'
  }
]

export default function DashboardPage() {
  const { user, isLoaded } = useUser()
  const { isSupported, isSubscribed, subscribe, sendTestNotification } = useNotifications()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState(mockUserStats)
  const [novels, setNovels] = useState(mockUserNovels)
  const [recentActivity, setRecentActivity] = useState(mockRecentActivity)

  useEffect(() => {
    if (isLoaded) {
      // Simulate API calls
      const fetchDashboardData = async () => {
        setLoading(true)
        await new Promise(resolve => setTimeout(resolve, 1000))
        setLoading(false)
      }
      fetchDashboardData()
    }
  }, [isLoaded])

  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getStatusBadge = (status, published) => {
    if (!published) return <Badge variant="secondary">Draft</Badge>
    if (status === 'ongoing') return <Badge variant="default">Berlanjut</Badge>
    if (status === 'completed') return <Badge variant="success">Selesai</Badge>
    return <Badge variant="warning">Hiatus</Badge>
  }

  const getActivityIcon = (type) => {
    switch (type) {
      case 'chapter_published':
        return <BookOpenIcon className="h-4 w-4 text-green-500" />
      case 'comment_received':
        return <UserGroupIcon className="h-4 w-4 text-blue-500" />
      case 'like_received':
        return <HeartIcon className="h-4 w-4 text-red-500" />
      default:
        return <ClockIcon className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Selamat datang, {user?.firstName || 'Penulis'}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Kelola novel dan pantau statistik Anda di sini
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Link href="/novels/create">
            <Button className="w-full h-20 text-left flex items-center justify-start space-x-4">
              <PlusIcon className="h-8 w-8" />
              <div>
                <div className="font-semibold">Tulis Novel Baru</div>
                <div className="text-sm opacity-80">Mulai karya terbaru Anda</div>
              </div>
            </Button>
          </Link>
          
          <Link href="/novels">
            <Button variant="outline" className="w-full h-20 text-left flex items-center justify-start space-x-4">
              <BookOpenIcon className="h-8 w-8" />
              <div>
                <div className="font-semibold">Jelajahi Novel</div>
                <div className="text-sm opacity-80">Baca karya penulis lain</div>
              </div>
            </Button>
          </Link>

          {isSupported && (
            <Button 
              variant="outline" 
              className="w-full h-20 text-left flex items-center justify-start space-x-4"
              onClick={isSubscribed ? sendTestNotification : subscribe}
            >
              <BellIcon className="h-8 w-8" />
              <div>
                <div className="font-semibold">
                  {isSubscribed ? 'Test Notifikasi' : 'Aktifkan Notifikasi'}
                </div>
                <div className="text-sm opacity-80">
                  {isSubscribed ? 'Kirim notifikasi test' : 'Dapatkan update terbaru'}
                </div>
              </div>
            </Button>
          )}
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <BookOpenIcon className="h-8 w-8 text-primary-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.novels}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Novel
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <PencilIcon className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.chapters}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Chapter
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <EyeIcon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.totalViews.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Views
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <HeartIcon className="h-8 w-8 text-red-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.totalLikes.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Likes
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <UserGroupIcon className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.followers}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Followers
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <ChartBarIcon className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.following}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Following
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* My Novels */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Novel Saya</CardTitle>
                <CardDescription>
                  Kelola dan pantau performa novel Anda
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {novels.map((novel) => (
                    <div
                      key={novel.id}
                      className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <Link 
                            href={`/novels/${novel.slug}`}
                            className="font-semibold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                          >
                            {novel.title}
                          </Link>
                          {getStatusBadge(novel.status, novel.published)}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                          <span>{novel.chapters} chapter</span>
                          <span>{novel.views.toLocaleString()} views</span>
                          <span>{novel.likes} likes</span>
                          <span>Update: {formatDate(novel.lastUpdated)}</span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Link href={`/novels/${novel.slug}/edit`}>
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                        </Link>
                        <Link href={`/novels/${novel.slug}/chapters/new`}>
                          <Button size="sm">
                            + Chapter
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                  
                  {novels.length === 0 && (
                    <div className="text-center py-8">
                      <BookOpenIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Anda belum memiliki novel
                      </p>
                      <Link href="/novels/create">
                        <Button>
                          <PlusIcon className="h-4 w-4 mr-2" />
                          Tulis Novel Pertama
                        </Button>
                      </Link>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Aktivitas Terbaru</CardTitle>
                <CardDescription>
                  Update terkini dari novel Anda
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex-shrink-0 mt-1">
                        {getActivityIcon(activity.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {activity.title}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {activity.novel}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                          {formatDate(activity.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))}
                  
                  {recentActivity.length === 0 && (
                    <div className="text-center py-6">
                      <ClockIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Belum ada aktivitas
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}