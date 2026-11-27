import { MUSEUM_CATEGORIES, type MuseumCategory } from '@/types/domain'

export const CATEGORY_LABELS: Record<MuseumCategory, string> = {
  travel: 'Yolculuk',
  career: 'Kariyer',
  art: 'Sanat',
  family: 'Aile',
  sport: 'Spor',
  education: 'Eğitim',
  goals: 'Hedefler',
}

export const CATEGORY_OPTIONS = MUSEUM_CATEGORIES.map((value) => ({ value, label: CATEGORY_LABELS[value] }))
