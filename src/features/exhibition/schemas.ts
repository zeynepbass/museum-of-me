import { z } from 'zod'
import { WALL_COLORS } from '@/types/domain'

export const exhibitionSchema = z.object({
  title: z.string().trim().min(1, 'Salon adı boş bırakılamaz.').max(60, 'Salon adı en fazla 60 karakter olabilir.'),
  description: z.string().trim().max(400, 'Salon açıklaması en fazla 400 karakter olabilir.'),
  wallColor: z.enum(WALL_COLORS),
  coverImage: z.string().nullable(),
})

export type ExhibitionValues = z.infer<typeof exhibitionSchema>
