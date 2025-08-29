import Link from 'next/link'
import Image from 'next/image'
import { Badge } from '@/components/ui/Badge'
import { formatDate, generateExcerpt, generateReadingTime } from '@/lib/utils'
import { 
  EyeIcon, 
  HeartIcon, 
  ChatBubbleLeftIcon,
  ClockIcon,
  UserIcon
} from '@heroicons/react/24/outline'

export function NovelCard({ novel }) {
  const {
    id,
    title,
    slug,
    description,
    cover_image,
    category,
    author,
    created_at,
    stats = {},
    status = 'ongoing'
  } = novel

  const statusVariant = {
    ongoing: 'default',
    completed: 'success',
    hiatus: 'warning',
    dropped: 'destructive'
  }

  const statusText = {
    ongoing: 'Berlanjut',
    completed: 'Selesai',
    hiatus: 'Hiatus',
    dropped: 'Berhenti'
  }

  return (
    <div className="group bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-md transition-all duration-200">
      {/* Cover Image */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <Link href={`/novels/${slug}`}>
          {cover_image ? (
            <Image
              src={cover_image}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-200"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 flex items-center justify-center">
              <div className="text-center">
                <UserIcon className="h-12 w-12 text-primary-400 mx-auto mb-2" />
                <p className="text-sm text-primary-600 dark:text-primary-400 font-medium">
                  {title}
                </p>
              </div>
            </div>
          )}
        </Link>

        {/* Status Badge */}
        <div className="absolute top-2 left-2">
          <Badge variant={statusVariant[status]} className="text-xs">
            {statusText[status]}
          </Badge>
        </div>

        {/* Category Badge */}
        {category && (
          <div className="absolute top-2 right-2">
            <Badge variant="secondary" className="text-xs">
              {category}
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <Link href={`/novels/${slug}`}>
          <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 line-clamp-2 mb-2 transition-colors">
            {title}
          </h3>
        </Link>

        {/* Author */}
        {author && (
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-2">
            <UserIcon className="h-4 w-4 mr-1" />
            <span>{author.name}</span>
          </div>
        )}

        {/* Description */}
        {description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 mb-3">
            {generateExcerpt(description, 120)}
          </p>
        )}

        {/* Stats */}
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-3">
          <div className="flex items-center space-x-3">
            <div className="flex items-center">
              <EyeIcon className="h-3 w-3 mr-1" />
              <span>{stats.views || 0}</span>
            </div>
            <div className="flex items-center">
              <HeartIcon className="h-3 w-3 mr-1" />
              <span>{stats.likes || 0}</span>
            </div>
            <div className="flex items-center">
              <ChatBubbleLeftIcon className="h-3 w-3 mr-1" />
              <span>{stats.comments || 0}</span>
            </div>
          </div>
          <div className="flex items-center">
            <ClockIcon className="h-3 w-3 mr-1" />
            <span>{formatDate(created_at)}</span>
          </div>
        </div>

        {/* Action Button */}
        <Link href={`/novels/${slug}`}>
          <button className="w-full bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium py-2 px-4 rounded-md transition-colors">
            Baca Novel
          </button>
        </Link>
      </div>
    </div>
  )
}

export function NovelCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm animate-pulse">
      {/* Cover Image Skeleton */}
      <div className="aspect-[3/4] bg-gray-300 dark:bg-gray-700"></div>
      
      {/* Content Skeleton */}
      <div className="p-4 space-y-3">
        <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
        <div className="space-y-2">
          <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
          <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-5/6"></div>
          <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-4/6"></div>
        </div>
        <div className="flex justify-between">
          <div className="flex space-x-3">
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-8"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-8"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-8"></div>
          </div>
          <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-16"></div>
        </div>
        <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded"></div>
      </div>
    </div>
  )
}