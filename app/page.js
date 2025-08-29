import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { NovelCard, NovelCardSkeleton } from '@/components/novels/NovelCard'
import { 
  BookOpenIcon, 
  PencilIcon, 
  UsersIcon, 
  BellIcon,
  SparklesIcon,
  TrendingUpIcon,
  HeartIcon,
  StarIcon
} from '@heroicons/react/24/outline'

// Mock data for demonstration
const featuredNovels = [
  {
    id: 1,
    title: 'Jejak Langkah di Atas Awan',
    slug: 'jejak-langkah-di-atas-awan',
    description: 'Sebuah perjalanan epik tentang seorang pemuda yang mencari makna hidup di tengah konflik antara tradisi dan modernitas. Dengan latar belakang pegunungan yang memukau, novel ini mengisahkan perjuangan, cinta, dan pengorbanan.',
    cover_image: null,
    category: 'Drama',
    author: {
      id: 1,
      name: 'Sari Melati',
      avatar_url: null
    },
    created_at: '2024-01-15T10:30:00Z',
    stats: {
      views: 15420,
      likes: 892,
      comments: 234
    },
    status: 'ongoing'
  },
  {
    id: 2,
    title: 'Rahasia Kota Tua',
    slug: 'rahasia-kota-tua',
    description: 'Misteri yang tersembunyi di balik bangunan-bangunan bersejarah Jakarta. Seorang arkeolog muda menemukan petunjuk tentang harta karun yang hilang sejak era kolonial.',
    cover_image: null,
    category: 'Misteri',
    author: {
      id: 2,
      name: 'Ahmad Wijaya',
      avatar_url: null
    },
    created_at: '2024-01-10T14:20:00Z',
    stats: {
      views: 23150,
      likes: 1205,
      comments: 387
    },
    status: 'ongoing'
  },
  {
    id: 3,
    title: 'Cinta di Ujung Senja',
    slug: 'cinta-di-ujung-senja',
    description: 'Kisah romantis tentang dua jiwa yang bertemu dalam situasi yang tidak terduga. Sebuah novel yang menghangatkan hati tentang cinta sejati yang melampaui batas waktu.',
    cover_image: null,
    category: 'Romance',
    author: {
      id: 3,
      name: 'Indira Putri',
      avatar_url: null
    },
    created_at: '2024-01-05T09:15:00Z',
    stats: {
      views: 31200,
      likes: 2100,
      comments: 567
    },
    status: 'completed'
  }
]

const features = [
  {
    icon: BookOpenIcon,
    title: 'Baca Gratis',
    description: 'Akses ribuan novel berkualitas tanpa biaya. Nikmati pengalaman membaca yang nyaman dengan fitur bookmark dan riwayat baca.'
  },
  {
    icon: PencilIcon,
    title: 'Tulis & Publikasi',
    description: 'Platform lengkap untuk penulis dengan editor WYSIWYG, manajemen chapter, dan tools publikasi yang mudah digunakan.'
  },
  {
    icon: UsersIcon,
    title: 'Komunitas Aktif',
    description: 'Bergabung dengan komunitas penulis dan pembaca yang supportif. Berikan feedback dan dapatkan kritik konstruktif.'
  },
  {
    icon: BellIcon,
    title: 'Notifikasi Real-time',
    description: 'Dapatkan notifikasi instan untuk chapter baru, komentar, dan update dari penulis favorit Anda.'
  }
]

const stats = [
  { label: 'Novel Aktif', value: '2,847', icon: BookOpenIcon },
  { label: 'Penulis', value: '1,293', icon: PencilIcon },
  { label: 'Pembaca', value: '45,672', icon: UsersIcon },
  { label: 'Chapter', value: '89,234', icon: SparklesIcon }
]

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Platform Novel
              <span className="text-primary-600 dark:text-primary-400 block">
                Indonesia Terbaik
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Baca dan tulis novel Indonesia dengan pengalaman yang tak terlupakan. 
              Bergabunglah dengan komunitas penulis dan pembaca yang passionate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/novels">
                <Button size="lg" className="w-full sm:w-auto">
                  <BookOpenIcon className="h-5 w-5 mr-2" />
                  Mulai Membaca
                </Button>
              </Link>
              <Link href="/novels/create">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <PencilIcon className="h-5 w-5 mr-2" />
                  Tulis Novel
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-20 h-20 bg-primary-200 dark:bg-primary-800 rounded-full opacity-20 animate-bounce-gentle"></div>
          <div className="absolute top-32 right-20 w-16 h-16 bg-secondary-200 dark:bg-secondary-800 rounded-full opacity-20 animate-bounce-gentle" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-primary-300 dark:bg-primary-700 rounded-full opacity-20 animate-bounce-gentle" style={{ animationDelay: '2s' }}></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-full">
                    <stat.icon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Novels */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Novel Unggulan
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Temukan novel-novel terbaik yang sedang trending
              </p>
            </div>
            <Link href="/novels">
              <Button variant="outline">
                Lihat Semua
                <TrendingUpIcon className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredNovels.map((novel) => (
              <NovelCard key={novel.id} novel={novel} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Mengapa Memilih Narasi Novels?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Platform yang dirancang khusus untuk komunitas novel Indonesia dengan fitur-fitur canggih
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-primary-100 dark:bg-primary-900 rounded-full group-hover:bg-primary-200 dark:group-hover:bg-primary-800 transition-colors">
                    <feature.icon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-700 dark:to-primary-800 rounded-2xl p-8 sm:p-12 text-center text-white">
            <div className="flex justify-center mb-6">
              <div className="p-3 bg-white/20 rounded-full">
                <HeartIcon className="h-12 w-12" />
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Bergabunglah dengan Komunitas Kami
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Dapatkan akses ke ribuan novel, bertemu dengan penulis favorit, 
              dan bagikan karya Anda dengan pembaca di seluruh Indonesia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/sign-up">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  <StarIcon className="h-5 w-5 mr-2" />
                  Daftar Gratis
                </Button>
              </Link>
              <Link href="/novels">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary-600">
                  Jelajahi Novel
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}