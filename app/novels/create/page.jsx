'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useUser } from '@clerk/nextjs'
import { toast } from 'react-hot-toast'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input, Textarea, Label } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { 
  BookOpenIcon,
  PhotoIcon,
  TagIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline'

const categories = [
  'Romance', 'Drama', 'Misteri', 'Fantasy', 'Sci-Fi', 
  'Horror', 'Komedi', 'Slice of Life', 'Action', 'Thriller',
  'Historical', 'Adventure', 'Supernatural', 'Psychological'
]

const popularTags = [
  'cinta', 'persahabatan', 'keluarga', 'sekolah', 'kuliah',
  'kerja', 'petualangan', 'misteri', 'supernatural', 'komedi',
  'drama', 'romantis', 'sedih', 'mengharukan', 'inspiratif'
]

export default function CreateNovelPage() {
  const { user, isLoaded } = useUser()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    tags: [],
    cover_image: '',
    mature_content: false,
    allow_comments: true
  })

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleTagToggle = (tag) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.title.trim() || !formData.description.trim()) {
      toast.error('Judul dan deskripsi harus diisi')
      return
    }

    if (!formData.category) {
      toast.error('Pilih kategori novel')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/novels', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      const result = await response.json()

      if (result.success) {
        toast.success('Novel berhasil dibuat!')
        router.push(`/novels/${result.data.slug}/edit`)
      } else {
        toast.error(result.error || 'Gagal membuat novel')
      }
    } catch (error) {
      console.error('Error creating novel:', error)
      toast.error('Terjadi kesalahan. Silakan coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <BookOpenIcon className="h-8 w-8 text-primary-600" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Tulis Novel Baru
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Mulai perjalanan menulis Anda dengan membuat novel baru
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Informasi Dasar</CardTitle>
              <CardDescription>
                Berikan informasi dasar tentang novel Anda
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Title */}
              <div>
                <Label htmlFor="title">
                  Judul Novel <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  name="title"
                  type="text"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Masukkan judul novel yang menarik..."
                  className="mt-2"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">
                  Judul yang baik akan menarik pembaca untuk membaca novel Anda
                </p>
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description">
                  Sinopsis <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Ceritakan tentang novel Anda. Apa yang membuatnya menarik? Siapa tokoh utamanya? Konflik apa yang akan dihadapi?"
                  rows={6}
                  className="mt-2"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">
                  Sinopsis yang menarik akan membantu pembaca memahami cerita Anda
                </p>
              </div>

              {/* Category */}
              <div>
                <Label htmlFor="category">
                  Kategori <span className="text-red-500">*</span>
                </Label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="mt-2 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                >
                  <option value="">Pilih kategori...</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                <p className="text-sm text-gray-500 mt-1">
                  Kategori membantu pembaca menemukan novel sesuai minat mereka
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Tags */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TagIcon className="h-5 w-5" />
                <span>Tag Novel</span>
              </CardTitle>
              <CardDescription>
                Tambahkan tag untuk membantu pembaca menemukan novel Anda
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label>Tag Populer</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {popularTags.map((tag) => (
                      <Badge
                        key={tag}
                        variant={formData.tags.includes(tag) ? 'default' : 'secondary'}
                        className="cursor-pointer hover:bg-primary-100 dark:hover:bg-primary-900 transition-colors"
                        onClick={() => handleTagToggle(tag)}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                {formData.tags.length > 0 && (
                  <div>
                    <Label>Tag Terpilih ({formData.tags.length})</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="default"
                          className="cursor-pointer"
                          onClick={() => handleTagToggle(tag)}
                        >
                          {tag} ×
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Cover Image */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <PhotoIcon className="h-5 w-5" />
                <span>Cover Novel</span>
              </CardTitle>
              <CardDescription>
                Tambahkan cover menarik untuk novel Anda (opsional)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div>
                <Label htmlFor="cover_image">URL Cover Image</Label>
                <Input
                  id="cover_image"
                  name="cover_image"
                  type="url"
                  value={formData.cover_image}
                  onChange={handleInputChange}
                  placeholder="https://example.com/cover-image.jpg"
                  className="mt-2"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Gunakan URL gambar atau upload ke layanan hosting gambar
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <InformationCircleIcon className="h-5 w-5" />
                <span>Pengaturan</span>
              </CardTitle>
              <CardDescription>
                Atur preferensi untuk novel Anda
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <input
                  id="mature_content"
                  name="mature_content"
                  type="checkbox"
                  checked={formData.mature_content}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <Label htmlFor="mature_content" className="flex-1">
                  Konten Dewasa
                  <span className="block text-sm text-gray-500 font-normal">
                    Centang jika novel mengandung konten untuk pembaca 18+
                  </span>
                </Label>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  id="allow_comments"
                  name="allow_comments"
                  type="checkbox"
                  checked={formData.allow_comments}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <Label htmlFor="allow_comments" className="flex-1">
                  Izinkan Komentar
                  <span className="block text-sm text-gray-500 font-normal">
                    Pembaca dapat memberikan komentar pada novel Anda
                  </span>
                </Label>
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              disabled={loading}
            >
              Batal
            </Button>
            <Button
              type="submit"
              loading={loading}
              disabled={loading}
            >
              {loading ? 'Membuat Novel...' : 'Buat Novel'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}