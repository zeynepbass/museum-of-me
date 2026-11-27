import { BookOpen, Flag, LayoutPanelLeft, Lock, Pencil, Star, type LucideIcon } from 'lucide-react'

export const heroArtworks = {
  main: { src: '/images/travel-aegean-dusk.jpg', alt: 'Gün batımında Ege denizi' },
  portrait: { src: '/images/memory-notebook-desk.jpg', alt: 'Ahşap masada açık bir defter ve kahve' },
  abstract: { src: '/images/art-color-field-burgundy.jpg', alt: 'Bordo ve toprak tonlarında renk alanı resmi' },
  placard: {
    title: "Bodrum'da ilk yaz",
    meta: 'Temmuz 2014 · Salon II, İlk Yolculuklar',
    note: 'Denizi ilk kez tek başıma gördüğüm akşam. Defterime “buraya döneceğim” yazdım.',
  },
} as const

export const previewImage = {
  src: '/images/gallery-room-burgundy.jpg',
  alt: 'Bordo duvarlı, ortasında bank olan bir sergi salonu',
} as const

export const steps = [
  { title: 'Müzeni kur', text: 'Müzene bir ad ver, kapak görselini seç ve kendini birkaç cümleyle anlat.' },
  { title: 'Salonlarını düzenle', text: 'Hayatını bölümlere ayır. Her salona kendi rengini, başlığını ve anılarını ekle.' },
  { title: 'Kapılarını aç', text: 'Hazır olduğunda yayınla. Bağlantını paylaş, ziyaretçi defterini oku.' },
] as const

export const featureImage = {
  src: '/images/gallery-hall-ivory.jpg',
  alt: 'Duvarında üç eser asılı aydınlık bir galeri salonu',
} as const

export const features: ReadonlyArray<{ icon: LucideIcon; title: string; text: string }> = [
  {
    icon: LayoutPanelLeft,
    title: 'Salon salon anlatım',
    text: 'Her salonun kendi duvar rengi, kapağı ve sırası var. Ziyaretçiler salonlar arasında bir sergideki gibi ilerler.',
  },
  { icon: Pencil, title: 'Duvar etiketleri', text: 'Her anı tarih, yer ve kısa bir notla, bir müze etiketi gibi sergilenir.' },
  {
    icon: Flag,
    title: 'Dönüm noktaları',
    text: 'Mezuniyetler, taşınmalar, ilk iş günü. Önemli anlar bir zaman çizgisinde sıralanır.',
  },
  {
    icon: Star,
    title: 'Hedefler ve hayaller',
    text: 'Henüz yaşanmamış olanlar için ayrı bir salon. Gerçekleşince sergiye taşı.',
  },
  {
    icon: Lock,
    title: 'Sen karar verirsin',
    text: 'Müzen sen yayınlayana kadar gizli kalır. İstediğin zaman yayından kaldırabilirsin.',
  },
  { icon: BookOpen, title: 'Ziyaretçi defteri', text: 'Müzeni gezenler sana bir not bırakabilir.' },
]
