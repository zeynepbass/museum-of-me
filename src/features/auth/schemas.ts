import { z } from 'zod'

const email = z
  .string()
  .trim()
  .min(1, 'E-posta adresini gir.')
  .email('Geçerli bir e-posta adresi gir, örneğin ad@alan.com.')

const newPassword = z
  .string()
  .min(8, 'Şifre en az 8 karakter olmalı.')
  .regex(/\d/, 'Şifrede en az bir rakam olmalı.')
  .regex(/[A-ZÇĞİÖŞÜ]/, 'Şifrede en az bir büyük harf olmalı.')

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Şifreni gir.'),
  remember: z.boolean(),
})

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, 'Adını ve soyadını gir.').max(60, 'Ad soyad en fazla 60 karakter olabilir.'),
  email,
  password: newPassword,
  acceptTerms: z.boolean().refine((value) => value, 'Devam etmek için koşulları kabul etmelisin.'),
})

export const forgotPasswordSchema = z.object({ email })

export const resetPasswordSchema = z
  .object({
    password: newPassword,
    confirmPassword: z.string().min(1, 'Yeni şifreni tekrar gir.'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Şifreler eşleşmiyor.',
    path: ['confirmPassword'],
  })

export type LoginValues = z.infer<typeof loginSchema>
export type RegisterValues = z.infer<typeof registerSchema>
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>

export function passwordStrength(password: string): 0 | 1 | 2 | 3 | 4 {
  if (!password) return 0
  let score = 0
  if (password.length >= 8) score += 1
  if (/\d/.test(password) && /[A-ZÇĞİÖŞÜ]/.test(password)) score += 1
  if (password.length >= 12) score += 1
  if (/[^A-Za-z0-9ÇĞİÖŞÜçğıöşü]/.test(password)) score += 1
  return Math.max(1, score) as 1 | 2 | 3 | 4
}
