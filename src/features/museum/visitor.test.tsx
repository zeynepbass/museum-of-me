import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { Toaster } from '@/components/ui/sonner'
import ExhibitionPage from '@/features/exhibition/pages/ExhibitionPage'
import { exhibitionService } from '@/services/exhibitionService'
import { resetDatabase } from '@/services/db'
import { guestbookService } from '@/services/guestbookService'
import { museumService } from '@/services/museumService'
import { useSessionStore } from '@/store/sessionStore'
import { renderWithProviders } from '@/test/renderWithProviders'
import MuseumPage from './pages/MuseumPage'

function renderVisitor(route: string) {
  return renderWithProviders(
    <>
      <Routes>
        <Route path="/login" element={<h1>Giriş</h1>} />
        <Route path="/m/:slug" element={<MuseumPage />} />
        <Route path="/m/:slug/rooms/:roomId" element={<ExhibitionPage />} />
      </Routes>
      <Toaster />
    </>,
    { route },
  )
}

beforeEach(async () => {
  await resetDatabase()
  useSessionStore.getState().signOut()
  sessionStorage.clear()
})

describe('müze sayfası', () => {
  it('müzeyi salonları, salon planı ve ziyaretçi defteriyle gösterir', async () => {
    renderVisitor('/m/kiyidan-kiyiya')
    expect(await screen.findByRole('heading', { level: 1, name: 'Kıyıdan Kıyıya' })).toBeInTheDocument()
    const plan = screen.getByRole('navigation', { name: 'Salon planı' })
    expect(within(plan).getAllByRole('link')).toHaveLength(5)
    expect(screen.getByRole('heading', { name: 'İlk Yolculuklar' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Dönüm noktaları' })).toBeInTheDocument()
    expect(await screen.findByText(/Haliç fotoğrafının hikâyesini/)).toBeInTheDocument()
    expect(screen.getByText("Müzeyi gezdin mi? Defne'ye bir not bırak.")).toBeInTheDocument()
  })

  it('ziyareti oturum başına bir kez sayar', async () => {
    renderVisitor('/m/kiyidan-kiyiya')
    await screen.findByRole('heading', { level: 1, name: 'Kıyıdan Kıyıya' })
    await waitFor(async () => expect((await museumService.getBySlug('kiyidan-kiyiya', null)).visitorCount).toBe(1285))
  })

  it('gizli müzeler için kapalı müze sayfası gösterir', async () => {
    await museumService.setVisibility('u-emre', 'm-bir-sehri-sevmek', false)
    renderVisitor('/m/bir-sehri-sevmek')
    expect(await screen.findByRole('heading', { name: 'Bu müze kapalı' })).toBeInTheDocument()
  })

  it('beğenmeye çalışan misafirleri girişe yönlendirir', async () => {
    renderVisitor('/m/kiyidan-kiyiya')
    await userEvent.click(await screen.findByRole('button', { name: /Beğen · 212/ }))
    expect(await screen.findByRole('heading', { name: 'Giriş' })).toBeInTheDocument()
  })

  it('giriş yapmış ziyaretçiler için beğeniyi açıp kapatır', async () => {
    useSessionStore.getState().signIn('u-emre', true)
    renderVisitor('/m/kiyidan-kiyiya')
    const like = await screen.findByRole('button', { name: /Beğen · 212/ })
    await userEvent.click(like)
    expect(await screen.findByRole('button', { name: /Beğendin · 213/ })).toHaveAttribute('aria-pressed', 'true')
    await waitFor(async () => expect((await museumService.getBySlug('kiyidan-kiyiya', null)).likedBy).toContain('u-emre'))
  })

  it('galeriyi salona göre filtreler ve lightbox\'ı açar', async () => {
    renderVisitor('/m/kiyidan-kiyiya')
    const gallery = (await screen.findByRole('heading', { name: 'Galeri' })).closest('section') as HTMLElement
    expect(within(gallery).getAllByRole('button', { name: /: büyüt$/ })).toHaveLength(14)
    await userEvent.click(within(gallery).getByRole('button', { name: 'Salon II' }))
    expect(within(gallery).getAllByRole('button', { name: /: büyüt$/ })).toHaveLength(4)

    await userEvent.click(within(gallery).getByRole('button', { name: "Kaçkarlar'da sis, 2019: büyüt" }))
    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByRole('heading', { name: "Kaçkarlar'da sis" })).toBeInTheDocument()
    expect(within(dialog).getByText(/4 \/ 4/)).toBeInTheDocument()
    await userEvent.click(within(dialog).getByRole('button', { name: 'Sonraki anı' }))
    expect(within(dialog).getByRole('heading', { name: "Haliç'te bir akşam" })).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('ziyaretçilerin deftere not bırakmasını sağlar', async () => {
    useSessionStore.getState().signIn('u-selin', true)
    renderVisitor('/m/kiyidan-kiyiya')
    const note = await screen.findByLabelText('Notun')
    await userEvent.type(note, 'Atölye salonunda uzun süre kaldım.')
    await userEvent.click(screen.getByRole('button', { name: 'Notu bırak' }))
    expect(await screen.findByText('Notun deftere yazıldı.')).toBeInTheDocument()
    expect(await screen.findByText('Atölye salonunda uzun süre kaldım.')).toBeInTheDocument()
    expect((await guestbookService.list('m-kiyidan-kiyiya'))[0]?.userId).toBe('u-selin')
  })
})

describe('sergi salonu sayfası', () => {
  it('butonlar ve ok tuşlarıyla anılar arasında gezinir', async () => {
    renderVisitor('/m/kiyidan-kiyiya/rooms/e-0-1')
    expect(await screen.findByRole('heading', { level: 1, name: 'İlk Yolculuklar' })).toBeInTheDocument()
    expect(screen.getByText(/Ekim 2012, İstanbul · 1 \/ 4/)).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Sonraki anı' }))
    expect(await screen.findByText(/Temmuz 2014, Muğla · 2 \/ 4/)).toBeInTheDocument()

    await userEvent.keyboard('{ArrowRight}')
    expect(await screen.findByText(/Mayıs 2015, Nevşehir · 3 \/ 4/)).toBeInTheDocument()
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}{ArrowLeft}')
    expect(await screen.findByText(/Ağustos 2019, Rize · 4 \/ 4/)).toBeInTheDocument()
  })

  it('şeritten anı açar ve komşu salonlara bağlantı verir', async () => {
    renderVisitor('/m/kiyidan-kiyiya/rooms/e-0-1')
    await userEvent.click(await screen.findByRole('button', { name: 'Kapadokya yolu, 2015' }))
    expect(screen.getByRole('button', { name: 'Kapadokya yolu, 2015' })).toHaveAttribute('aria-current', 'true')
    const nav = screen.getByRole('navigation', { name: 'Salonlar arası geçiş' })
    expect(within(nav).getByRole('link', { name: /Önceki salon\s*IÇocukluk/ })).toHaveAttribute('href', '/m/kiyidan-kiyiya/rooms/e-0-0')
    expect(within(nav).getByRole('link', { name: /Sonraki salon\s*IIIAtölye/ })).toHaveAttribute('href', '/m/kiyidan-kiyiya/rooms/e-0-2')
  })

  it('anısı olmayan salonlar için boş duvar gösterir', async () => {
    const room = await exhibitionService.create('u-defne', 'm-kiyidan-kiyiya', {
      title: 'Lizbon',
      description: '',
      wallColor: 'sage',
      coverImage: null,
    })
    renderVisitor(`/m/kiyidan-kiyiya/rooms/${room.id}`)
    expect(await screen.findByRole('heading', { name: 'Bu salonun duvarları boş' })).toBeInTheDocument()
  })

  it('bilinmeyen salonlar için kapalı salon gösterir', async () => {
    renderVisitor('/m/kiyidan-kiyiya/rooms/yok')
    expect(await screen.findByRole('heading', { name: 'Bu salon kapalı' })).toBeInTheDocument()
  })
})

describe('lightbox odağı', () => {
  it('odağı lightbox\'ı açan kontrole geri verir', async () => {
    renderVisitor('/m/kiyidan-kiyiya/rooms/e-0-1')
    const zoom = await screen.findByRole('button', { name: 'Anıyı büyüt' })
    await userEvent.click(zoom)
    await screen.findByRole('dialog')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(zoom).toHaveFocus())
  })
})
