import { z } from 'zod'
import { currentMonthInputValue } from '@/utils/format'

export const memorySchema = z.object({
  image: z.string().min(1, 'Anı için bir görsel seç ya da yükle.'),
  imageAlt: z.string().trim().max(140, 'Görsel açıklaması en fazla 140 karakter olabilir.'),
  title: z.string().trim().min(1, 'Anının bir başlığı olmalı.').max(80, 'Başlık en fazla 80 karakter olabilir.'),
  month: z
    .string()
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Ay ve yıl seç, örneğin Ağustos 2019.')
    .refine((value) => value <= currentMonthInputValue(), 'Gelecekteki bir tarih seçilemez.'),
  location: z.string().trim().max(60, 'Yer en fazla 60 karakter olabilir.'),
  exhibitionId: z.string().min(1, 'Bir salon seç.'),
  description: z.string().trim().max(280, 'Duvar etiketi en fazla 280 karakter olabilir.'),
  isFeatured: z.boolean(),
})

export type MemoryValues = z.infer<typeof memorySchema>
