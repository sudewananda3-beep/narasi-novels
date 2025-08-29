'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { NovelCard, NovelCardSkeleton } from '@/components/novels/NovelCard'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  Squares2X2Icon,
  ListBulletIcon
} from '@heroicons/react/24/outline'

const categories = [
  'Semua',
  'Romance',
  'Drama',
  'Misteri',
  'Fantasy',
  'Sci-Fi',
  'Horror',
  'Komedi',
  'Slice of Life',
  'Action'
]

const sortOptions = [
  { value: 'latest', label: 'Terbaru' },
  { value: 'popular', label: 'Terpopuler' },
  { value: 'views', label: 'Paling Banyak Dibaca' },
  { value: 'title', label: 'Judul A-Z' }
]

// Mock data - replace with actual API calls
const mockNovels = [
  {
    id: 1,
    title: 'Jejak Langkah di Atas Awan',
    slug: 'jejak-langkah-di-atas-awan',
    description: 'Sebuah perjalanan epik tentang seorang pemuda yang mencari makna hidup di tengah konflik antara tradisi dan modernitas.',
    cover_image: null,
    category: 'Drama',
    author: { id: 1, name: 'Sari Melati', avatar_url: null },
    created_at: '2024-01-15T10:30:00Z',
    stats: { views: 15420, likes: 892, comments: 234 },
    status: 'ongoing'
  },
  {
    id: 2,
    title: 'Rahasia Kota Tua',
    slug: 'rahasia-kota-tua',
    description: 'Misteri yang tersembunyi di balik bangunan-bangunan bersejarah Jakarta.',
    cover_image: null,
    category: 'Misteri',
    author: { id: 2, name: 'Ahmad Wijaya', avatar_url: null },
    created_at: '2024-01-10T14:20:00Z',
    stats: { views: 23150, likes: 1205, comments: 387 },
    status: 'ongoing'
  },
  {
    id: 3,
    title: 'Cinta di Ujung Senja',
    slug: 'cinta-di-ujung-senja',
    description: 'Kisah romantis tentang dua jiwa yang bertemu dalam situasi yang tidak terduga.',
    cover_image: null,
    category: 'Romance',
    author: { id: 3, name: 'Indira Putri', avatar_url: null },
    created_at: '2024-01-05T09:15:00Z',
    stats: { views: 31200, likes: 2100, comments: 567 },
    status: 'completed'
  },
  {
    id: 4,
    title: 'Penjaga Dimensi',
    slug: 'penjaga-dimensi',
    description: 'Dalam dunia yang penuh dengan portal dimensi, seorang penjaga muda harus melindungi keseimbangan.',
    cover_image: null,
    category: 'Fantasy',
    author: { id: 4, name: 'Rizki Pratama', avatar_url: null },
    created_at: '2024-01-01T12:00:00Z',
    stats: { views: 18900, likes: 1456, comments: 298 },
    status: 'ongoing'
  },
  {
    id: 5,
    title: 'Detektif Cilik',
    slug: 'detektif-cilik',
    description: 'Petualangan seorang anak yang memiliki kemampuan deduksi luar biasa.',
    cover_image: null,
    category: 'Misteri',
    author: { id: 5, name: 'Maya Sari', avatar_url: null },
    created_at: '2023-12-28T16:45:00Z',
    stats: { views: 12300, likes: 789, comments: 156 },
    status: 'ongoing'
  },
  {
    id: 6,
    title: 'Startup Dreams',
    slug: 'startup-dreams',
    description: 'Perjuangan anak muda membangun startup teknologi dari nol hingga sukses.',
    cover_image: null,
    category: 'Slice of Life',
    author: { id: 6, name: 'Budi Santoso', avatar_url: null },
    created_at: '2023-12-25T08:30:00Z',
    stats: { views: 9876, likes: 543, comments: 87 },
    status: 'completed'
  }
]

export default function NovelsPage() {
  const searchParams = useSearchParams()
  const [novels, setNovels] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'Semua')
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'latest')
  const [viewMode, setViewMode] = useState('grid')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    // Simulate API call
    const fetchNovels = async () => {
      setLoading(true)
      // In real implementation, this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      let filteredNovels = [...mockNovels]
      
      // Apply category filter
      if (selectedCategory !== 'Semua') {
        filteredNovels = filteredNovels.filter(novel => novel.category === selectedCategory)
      }
      
      // Apply search filter
      if (searchTerm) {
        filteredNovels = filteredNovels.filter(novel =>
          novel.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          novel.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          novel.author.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      }
      
      // Apply sorting
      switch (sortBy) {
        case 'popular':
          filteredNovels.sort((a, b) => b.stats.likes - a.stats.likes)
          break
        case 'views':
          filteredNovels.sort((a, b) => b.stats.views - a.stats.views)
          break
        case 'title':
          filteredNovels.sort((a, b) => a.title.localeCompare(b.title))
          break
        default: // latest
          filteredNovels.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      }
      
      setNovels(filteredNovels)
      setLoading(false)
    }

    fetchNovels()
  }, [searchTerm, selectedCategory, sortBy])

  const handleSearch = (e) => {
    e.preventDefault()
    // Update URL params would go here
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Jelajahi Novel
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Temukan ribuan novel menarik dari penulis Indonesia
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8">
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="mb-6">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Cari novel, penulis, atau kata kunci..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4"
              />
            </div>
          </form>

          {/* Filter Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <FunnelIcon className="h-4 w-4 mr-2" />
                Filter
              </Button>

              {/* Category Filter */}
              <div className="hidden lg:flex items-center gap-2 flex-wrap">
                {categories.map((category) => (
                  <Badge
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'secondary'}
                    className="cursor-pointer hover:bg-primary-100 dark:hover:bg-primary-900 transition-colors"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              {/* View Mode */}
              <div className="flex border border-gray-300 dark:border-gray-600 rounded-md">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                >
                  <Squares2X2Icon className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                >
                  <ListBulletIcon className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="lg:hidden mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Badge
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'secondary'}
                    className="cursor-pointer hover:bg-primary-100 dark:hover:bg-primary-900 transition-colors"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {loading ? 'Memuat...' : `Menampilkan ${novels.length} novel`}
            {selectedCategory !== 'Semua' && ` dalam kategori ${selectedCategory}`}
            {searchTerm && ` untuk "${searchTerm}"`}
          </p>
        </div>

        {/* Novels Grid/List */}
        {loading ? (
          <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'} gap-6`}>
            {Array.from({ length: 8 }).map((_, index) => (
              <NovelCardSkeleton key={index} />
            ))}
          </div>
        ) : novels.length > 0 ? (
          <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'} gap-6`}>
            {novels.map((novel) => (
              <NovelCard key={novel.id} novel={novel} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Tidak ada novel ditemukan
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Coba ubah filter atau kata kunci pencarian Anda
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('Semua')
              }}
            >
              Reset Filter
            </Button>
          </div>
        )}

        {/* Load More */}
        {!loading && novels.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Muat Lebih Banyak
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}