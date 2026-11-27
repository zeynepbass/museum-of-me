import { z } from 'zod'
import { MUSEUM_CATEGORIES } from '@/types/domain'

export const museumSchema = z.object({
  title: z.string().trim().min(2, 'Müze adı en az 2 karakter olmalı.').max(60, 'Müze adı en fazla 60 karakter olabilir.'),
  description: z
    .string()
    .trim()
    .min(10, 'Müzeni birkaç kelimeyle anlat (en az 10 karakter).')
    .max(220, 'Açıklama en fazla 220 karakter olabilir.'),
  welcome: z.string().trim().max(400, 'Karşılama metni en fazla 400 karakter olabilir.'),
  category: z.enum(MUSEUM_CATEGORIES, { message: 'Bir kategori seç.' }),
  coverImage: z.string().min(1, 'Bir kapak görseli seç ya da yükle.'),
})

export type MuseumValues = z.infer<typeof museumSchema>
