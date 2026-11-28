import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { Toaster } from '@/components/ui/sonner'
import { authService } from '@/services/authService'
import { resetDatabase } from '@/services/db'
import { museumService } from '@/services/museumService'
import { useSessionStore } from '@/store/sessionStore'
import { renderWithProviders } from '@/test/renderWithProviders'
import ProfilePage from './pages/ProfilePage'
import PublicProfilePage from './pages/PublicProfilePage'
import { buildSocials } from './socials'

function renderProfile(route: string) {
  return renderWithProviders(
    <>
      <Routes>
        <Route path="/" element={<h1>Ana sayfa</h1>} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/u/:username" element={<PublicProfilePage />} />
      </Routes>
      <Toaster />
    </>,
    { route },
  )
}

beforeEach(async () => {
  await resetDatabase()
  useSessionStore.getState().signOut()
})

describe('kendi profili', () => {
  beforeEach(() => useSessionStore.getState().signIn('u-defne', true))

  it('profili, müzeyi ve yayındaki salonları gösterir', async () => {
    renderProfile('/profile')
    expect(await screen.findByRole('heading', { level: 1, name: 'Defne Aksoy' })).toBeInTheDocument()
    expect(screen.getByText('@defneaksoy · İzmir')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /defneaksoy \(yeni sekmede açılır\)/ })).toHaveAttribute('href', 'https://instagram.com/defneaksoy')
    expect(screen.getByRole('heading', { name: 'Yayındaki sergiler' })).toBeInTheDocument()
    expect(screen.getByText('Mart 2025')).toBeInTheDocument()
  })

  it('geçersiz kullanıcı adlarını açıklar', async () => {
    renderProfile('/profile')
    const username = await screen.findByLabelText('Kullanıcı adı')
    await userEvent.clear(username)
    await userEvent.type(username, 'defne aksoy')
    await userEvent.click(screen.getByRole('button', { name: 'Profili kaydet' }))
    expect(await screen.findByText('Kullanıcı adında boşluk olamaz.')).toBeInTheDocument()
    expect(username).toHaveAttribute('aria-invalid', 'true')
  })

  it('servisten gelen alınmış kullanıcı adı hatasını gösterir', async () => {
    renderProfile('/profile')
    const username = await screen.findByLabelText('Kullanıcı adı')
    await userEvent.clear(username)
    await userEvent.type(username, 'emrekaya')
    await userEvent.click(screen.getByRole('button', { name: 'Profili kaydet' }))
    expect(await screen.findByText('Bu kullanıcı adı alınmış. Başka bir ad dene.')).toBeInTheDocument()
  })

  it('profil değişikliklerini kaydeder', async () => {
    renderProfile('/profile')
    const bio = await screen.findByLabelText('Biyografi')
    await userEvent.clear(bio)
    await userEvent.type(bio, 'Kıyıları belgeliyorum.')
    await userEvent.clear(screen.getByLabelText('Instagram'))
    await userEvent.type(screen.getByLabelText('Instagram'), '@defne.kiyi')
    await userEvent.click(screen.getByRole('button', { name: 'Profili kaydet' }))
    expect(await screen.findByText('Profilin kaydedildi.')).toBeInTheDocument()
    const saved = await authService.getUser('u-defne')
    expect(saved.bio).toBe('Kıyıları belgeliyorum.')
    expect(saved.socials[0]).toEqual({ kind: 'instagram', label: 'defne.kiyi', url: 'https://instagram.com/defne.kiyi' })
  })

  it('oturumu kapatır', async () => {
    renderProfile('/profile')
    await userEvent.click(await screen.findByRole('button', { name: 'Çıkış yap' }))
    expect(await screen.findByRole('heading', { name: 'Ana sayfa' })).toBeInTheDocument()
    expect(useSessionStore.getState().userId).toBeNull()
  })
})

describe('herkese açık profil', () => {
  it('başka bir kullanıcıyı herkese açık müzesiyle gösterir', async () => {
    renderProfile('/u/emrekaya')
    expect(await screen.findByRole('heading', { level: 1, name: 'Emre Kaya' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: "Emre'nin müzesi" })).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: 'Salonlar' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Çıkış yap' })).not.toBeInTheDocument()
  })

  it('gizli müzeyi ziyaretçilerden saklar', async () => {
    await museumService.setVisibility('u-emre', 'm-bir-sehri-sevmek', false)
    renderProfile('/u/emrekaya')
    expect(await screen.findByText('Emre Kaya henüz müzesini ziyaretçilere açmadı.')).toBeInTheDocument()
  })

  it('bilinmeyen kullanıcılar için bulunamadı sayfası gösterir', async () => {
    renderProfile('/u/yok-boyle')
    expect(await screen.findByRole('heading', { name: 'Bu profil bulunamadı' })).toBeInTheDocument()
  })
})

describe('buildSocials', () => {
  it('Instagram ve web sitesi bağlantılarını yeniden oluşturur, diğer bağlantıları korur', () => {
    const result = buildSocials([{ kind: 'link', label: 'behance/defne', url: 'https://behance.net/defne' }], {
      instagram: '@ada',
      website: 'https://ada.com/',
    })
    expect(result.map((link) => link.label)).toEqual(['ada', 'ada.com', 'behance/defne'])
  })
})

