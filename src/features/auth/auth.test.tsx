import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { GuestOnly, RequireAuth } from '@/app/router/guards'
import { DEMO_CREDENTIALS } from '@/data/seed'
import { resetDatabase } from '@/services/db'
import { useSessionStore } from '@/store/sessionStore'
import { renderWithProviders } from '@/test/renderWithProviders'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import { passwordStrength, registerSchema, resetPasswordSchema } from './schemas'

function renderAuthRoutes(route: string) {
  return renderWithProviders(
    <Routes>
      <Route element={<GuestOnly />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>
      <Route element={<RequireAuth />}>
        <Route path="/studio" element={<h1>Editör</h1>} />
        <Route path="/studio/new" element={<h1>Yeni müze</h1>} />
        <Route path="/my-museum" element={<h1>Müzem</h1>} />
      </Route>
    </Routes>,
    { route },
  )
}

beforeEach(async () => {
  await resetDatabase()
  useSessionStore.getState().signOut()
  localStorage.clear()
  sessionStorage.clear()
})

describe('giriş', () => {
  it('boş form için doğrulama mesajlarını gösterir', async () => {
    renderAuthRoutes('/login')
    await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))
    expect(await screen.findByText('E-posta adresini gir.')).toBeInTheDocument()
    expect(screen.getByText('Şifreni gir.')).toBeInTheDocument()
    expect(screen.getByLabelText('E-posta')).toHaveAttribute('aria-invalid', 'true')
  })

  it('hatalı bilgileri sayfadan ayrılmadan bildirir', async () => {
    renderAuthRoutes('/login')
    await userEvent.type(screen.getByLabelText('E-posta'), DEMO_CREDENTIALS.email)
    await userEvent.type(screen.getByLabelText('Şifre'), 'YanlisSifre1')
    await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))
    expect(await screen.findByText('E-posta adresi ya da şifre hatalı.')).toBeInTheDocument()
    expect(useSessionStore.getState().userId).toBeNull()
  })

  it('giriş yapar ve istenen sayfaya döner', async () => {
    renderAuthRoutes('/studio')
    expect(await screen.findByRole('heading', { name: 'Tekrar hoş geldin.' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'demo hesabını kullan' }))
    await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))
    expect(await screen.findByRole('heading', { name: 'Editör' })).toBeInTheDocument()
    expect(useSessionStore.getState().userId).toBe('u-defne')
  })

  it('"Beni hatırla" kapalıyken oturumu localStorage\'a yazmaz', async () => {
    renderAuthRoutes('/login')
    await userEvent.click(screen.getByRole('button', { name: 'demo hesabını kullan' }))
    await userEvent.click(screen.getByLabelText('Beni hatırla'))
    await userEvent.click(screen.getByRole('button', { name: 'Giriş yap' }))
    await screen.findByRole('heading', { name: 'Müzem' })
    expect(localStorage.getItem('museum-of-me:session')).toBeNull()
    expect(sessionStorage.getItem('museum-of-me:session')).toContain('u-defne')
  })
})

describe('kayıt', () => {
  it('hesap oluşturur ve ziyaretçiyi müze oluşturma adımına yönlendirir', async () => {
    renderAuthRoutes('/register')
    await userEvent.type(screen.getByLabelText('Ad soyad'), 'Deniz Er')
    await userEvent.type(screen.getByLabelText('E-posta'), 'deniz@ornek.com')
    await userEvent.type(screen.getByLabelText('Şifre'), 'GizliSifre1')
    await userEvent.click(screen.getByRole('button', { name: 'Hesabımı oluştur' }))
    expect(await screen.findByText('Devam etmek için koşulları kabul etmelisin.')).toBeInTheDocument()
    await userEvent.click(screen.getByLabelText(/Kullanım koşullarını/))
    await userEvent.click(screen.getByRole('button', { name: 'Hesabımı oluştur' }))
    expect(await screen.findByRole('heading', { name: 'Müzem' })).toBeInTheDocument()
    expect(useSessionStore.getState().userId).toMatch(/^u-/)
  })

  it('giriş yapmış ziyaretçileri misafir sayfalarından yönlendirir', async () => {
    useSessionStore.getState().signIn('u-defne', true)
    renderAuthRoutes('/register')
    expect(await screen.findByRole('heading', { name: 'Müzem' })).toBeInTheDocument()
  })
})

describe('kimlik doğrulama şemaları', () => {
  it('tasarımdaki şifre kurallarını uygular', () => {
    const base = { fullName: 'Ada', email: 'ada@ornek.com', acceptTerms: true }
    expect(registerSchema.safeParse({ ...base, password: 'kisa' }).success).toBe(false)
    expect(registerSchema.safeParse({ ...base, password: 'uzunsifre1' }).success).toBe(false)
    expect(registerSchema.safeParse({ ...base, password: 'Uzunsifre1' }).success).toBe(true)
  })

  it('sıfırlamada şifrelerin eşleşmesini zorunlu kılar', () => {
    const result = resetPasswordSchema.safeParse({ password: 'Uzunsifre1', confirmPassword: 'Uzunsifre2' })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.path).toEqual(['confirmPassword'])
  })

  it('şifre gücünü puanlar', () => {
    expect(passwordStrength('')).toBe(0)
    expect(passwordStrength('abc')).toBe(1)
    expect(passwordStrength('Uzunsifre1')).toBe(2)
    expect(passwordStrength('Uzun.Sifre-2026')).toBe(4)
  })
})
