import { z } from 'zod'

export const profileSchema = z.object({
  avatar: z.string().nullable(),
  fullName: z.string().trim().min(2, 'Adını ve soyadını gir.').max(60, 'Ad soyad en fazla 60 karakter olabilir.'),
  username: z
    .string()
    .trim()
    .min(3, 'Kullanıcı adı en az 3 karakter olmalı.')
    .max(30, 'Kullanıcı adı en fazla 30 karakter olabilir.')
    .refine((value) => !/\s/.test(value), 'Kullanıcı adında boşluk olamaz.')
    .refine((value) => /^[a-z0-9._]+$/.test(value), 'Yalnızca küçük harf, rakam, nokta ve alt çizgi kullan.'),
  bio: z.string().trim().max(300, 'Biyografi en fazla 300 karakter olabilir.'),
  location: z.string().trim().max(60, 'Konum en fazla 60 karakter olabilir.'),
  website: z
    .string()
    .trim()
    .refine((value) => value === '' || /^https?:\/\/[^\s.]+\.[^\s]{2,}$/.test(value), 'Geçerli bir adres gir, örneğin https://ornek.com.'),
  instagram: z
    .string()
    .trim()
    .refine((value) => value === '' || /^@?[A-Za-z0-9._]{1,30}$/.test(value), 'Instagram kullanıcı adını @ olmadan ya da @ ile yaz.'),
})

export type ProfileValues = z.infer<typeof profileSchema>
