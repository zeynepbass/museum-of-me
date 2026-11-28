import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { Toaster } from '@/components/ui/sonner'
import { authService } from '@/services/authService'
import { resetDatabase } from '@/services/db'
import { museumService } from '@/services/museumService'
import { useSessionStore } from '@/store/sessionStore'
import { renderWithProviders } from '@/test/renderWithProviders'
import CreateMuseumPage from './pages/CreateMuseumPage'
import StudioPage from './pages/StudioPage'

function renderStudio(route: string) {
  return renderWithProviders(
    <>
      <Routes>
        <Route path="/" element={<h1>Ana sayfa</h1>} />
        <Route path="/studio" element={<StudioPage />} />
        <Route path="/studio/new" element={<CreateMuseumPage />} />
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

describe('müze yönetimi', () => {
  it('yeni kullanıcı için gizli bir müze oluşturur', async () => {
    const user = await authService.register({ fullName: 'Ada Yıldız', email: 'ada.y@ornek.com', password: 'GizliSifre1' })
    useSessionStore.getState().signIn(user.id, true)
    renderStudio('/studio')

    const title = await screen.findByLabelText('Müze adı')
    expect(title).toHaveValue("Ada'nın Müzesi")
    await userEvent.type(screen.getByLabelText('Kısa açıklama'), 'Kısa bir hayat hikâyesi.')
    await userEvent.click(screen.getByRole('button', { name: 'Müzemi oluştur' }))

    expect(await screen.findByText('Müzende henüz salon yok')).toBeInTheDocument()
    const museum = await museumService.getByOwner(user.id)
    expect(museum).toMatchObject({ title: "Ada'nın Müzesi", isPublic: false })
  })

  it('kaydetmeden önce müze bilgilerini doğrular', async () => {
    const user = await authService.register({ fullName: 'Can Ak', email: 'can@ornek.com', password: 'GizliSifre1' })
    useSessionStore.getState().signIn(user.id, true)
    renderStudio('/studio/new')
    await userEvent.clear(await screen.findByLabelText('Müze adı'))
    await userEvent.click(screen.getByRole('button', { name: 'Müzemi oluştur' }))
    expect(await screen.findByText('Müze adı en az 2 karakter olmalı.')).toBeInTheDocument()
    expect(screen.getByText('Müzeni birkaç kelimeyle anlat (en az 10 karakter).')).toBeInTheDocument()
  })

  it('müze bilgilerini düzenler ve değişiklikleri yayınlar', async () => {
    useSessionStore.getState().signIn('u-defne', true)
    renderStudio('/studio')

    const sidebar = await screen.findByRole('complementary', { name: 'Müze yapısı' })
    await userEvent.click(within(sidebar).getAllByRole('button', { name: /Düzenle|Müze bilgileri/ })[0] as HTMLElement)
    const titleInput = await screen.findByLabelText('Müze adı')
    await userEvent.clear(titleInput)
    await userEvent.type(titleInput, 'Kıyıdan Kıyıya, Yeniden')
    await userEvent.click(screen.getByRole('button', { name: 'Bilgileri kaydet' }))

    expect(await screen.findByText('Müze bilgileri kaydedildi.')).toBeInTheDocument()
    await waitFor(async () =>
      expect((await museumService.getByOwner('u-defne'))?.title).toBe('Kıyıdan Kıyıya, Yeniden'),
    )
  })

  it('üst çubuktaki anahtarla müzeyi yayından kaldırır', async () => {
    useSessionStore.getState().signIn('u-defne', true)
    renderStudio('/studio')
    await userEvent.click(await screen.findByRole('switch', { name: /Müze yayında/ }))
    expect(await screen.findByText('Müzen yayından kaldırıldı.')).toBeInTheDocument()
    expect((await museumService.getByOwner('u-defne'))?.isPublic).toBe(false)
  })

  it('müzeyi yalnızca onaydan sonra siler', async () => {
    useSessionStore.getState().signIn('u-defne', true)
    renderStudio('/studio')
    await userEvent.click(await screen.findByRole('button', { name: 'Müzeyi sil' }))
    const dialog = await screen.findByRole('alertdialog')
    expect(within(dialog).getByText('5 salon ve 14 anı da silinir. Bu işlem geri alınamaz.')).toBeInTheDocument()
    await userEvent.click(within(dialog).getByRole('button', { name: 'Vazgeç' }))
    expect(await museumService.getByOwner('u-defne')).not.toBeNull()

    await userEvent.click(screen.getByRole('button', { name: 'Müzeyi sil' }))
    await userEvent.click(within(await screen.findByRole('alertdialog')).getByRole('button', { name: 'Müzeyi sil' }))
    expect(await screen.findByRole('heading', { name: 'Ana sayfa' })).toBeInTheDocument()
    expect(await museumService.getByOwner('u-defne')).toBeNull()
  })
})
