import { QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactNode } from 'react'
import { Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Toaster } from '@/components/ui/sonner'
import { useReorderExhibitions } from '@/features/exhibition/api/exhibitionMutations'
import { museumKeys } from '@/features/museum/api/museumQueries'
import { createQueryClient } from '@/lib/queryClient'
import { resetDatabase } from '@/services/db'
import { exhibitionService } from '@/services/exhibitionService'
import { museumService } from '@/services/museumService'
import { useSessionStore } from '@/store/sessionStore'
import { renderWithProviders } from '@/test/renderWithProviders'
import StudioPage from './pages/StudioPage'

function renderStudio() {
  return renderWithProviders(
    <>
      <Routes>
        <Route path="/studio" element={<StudioPage />} />
      </Routes>
      <Toaster />
    </>,
    { route: '/studio' },
  )
}

beforeEach(async () => {
  await resetDatabase()
  useSessionStore.getState().signIn('u-defne', true)
})

describe('salon yönetimi', () => {
  it('duvar renkli bir salon ekler ve onu seçer', async () => {
    renderStudio()
    const sidebar = await screen.findByRole('complementary', { name: 'Müze yapısı' })
    await userEvent.click(within(sidebar).getByRole('button', { name: 'Salon ekle' }))

    await userEvent.click(screen.getByRole('button', { name: 'Salonu ekle' }))
    expect(await screen.findByText('Salon adı boş bırakılamaz.')).toBeInTheDocument()

    await userEvent.type(screen.getByLabelText('Salon adı'), 'Lizbon')
    await userEvent.click(screen.getByRole('radio', { name: 'Adaçayı' }))
    await userEvent.click(screen.getByRole('button', { name: 'Salonu ekle' }))

    expect(await screen.findByText('Salon eklendi.')).toBeInTheDocument()
    expect(await screen.findByRole('heading', { level: 1, name: 'Lizbon' })).toBeInTheDocument()
    const museum = await museumService.getByOwner('u-defne')
    expect(museum?.exhibitions.at(-1)).toMatchObject({ title: 'Lizbon', wallColor: 'sage', position: 5 })
  })

  it('salon ayarlarını düzenler', async () => {
    renderStudio()
    await userEvent.click(await screen.findByRole('button', { name: 'Salon ayarları' }))
    const title = await screen.findByLabelText('Salon adı')
    expect(title).toHaveValue('Çocukluk')
    await userEvent.clear(title)
    await userEvent.type(title, 'Karşıyaka Yılları')
    await userEvent.click(screen.getByRole('radio', { name: 'Okra' }))
    await userEvent.click(screen.getByRole('button', { name: 'Salonu kaydet' }))

    expect(await screen.findByText('Salon kaydedildi.')).toBeInTheDocument()
    await waitFor(async () =>
      expect((await museumService.getByOwner('u-defne'))?.exhibitions[0]).toMatchObject({
        title: 'Karşıyaka Yılları',
        wallColor: 'ochre',
      }),
    )
  })

  it('onaydan sonra salonu ve içindeki anıları siler', async () => {
    renderStudio()
    await userEvent.click(await screen.findByRole('button', { name: 'Salon ayarları' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Salonu sil' }))
    const dialog = await screen.findByRole('alertdialog')
    expect(within(dialog).getByText('Salondaki 4 anı da silinir. Bu işlem geri alınamaz.')).toBeInTheDocument()
    await userEvent.click(within(dialog).getByRole('button', { name: 'Salonu sil' }))

    expect(await screen.findByText('Salon silindi.')).toBeInTheDocument()
    const museum = await museumService.getByOwner('u-defne')
    expect(museum?.exhibitions.map((entry) => entry.title)).toEqual(['İlk Yolculuklar', 'Atölye', 'Öğrendiklerim', 'Hedefler'])
    expect(museum?.memoryCount).toBe(10)
  })

  it('her salon için klavyeyle erişilebilir sürükleme tutamacı sunar', async () => {
    renderStudio()
    const handles = await screen.findAllByRole('button', { name: /salonunu taşı/ })
    expect(handles).toHaveLength(5)
    expect(handles[0]).toHaveAttribute('aria-roledescription', 'sortable')
  })
})

describe('useReorderExhibitions', () => {
  function setup() {
    const queryClient = createQueryClient()
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    )
    return { queryClient, wrapper }
  }

  it('sırayı iyimser biçimde günceller ve kalıcı olarak kaydeder', async () => {
    const { queryClient, wrapper } = setup()
    const museum = await museumService.getByOwner('u-defne')
    queryClient.setQueryData(museumKeys.owned('u-defne'), museum)
    const ids = museum?.exhibitions.map((entry) => entry.id) ?? []
    const reversed = [...ids].reverse()

    const { result } = renderHook(() => useReorderExhibitions('u-defne', 'm-kiyidan-kiyiya'), { wrapper })
    act(() => result.current.mutate(reversed))

    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    const saved = await museumService.getByOwner('u-defne')
    expect(saved?.exhibitions.map((entry) => entry.id)).toEqual(reversed)
  })

  it('kaydetme başarısız olursa iyimser sıralamayı geri alır', async () => {
    const { queryClient, wrapper } = setup()
    const museum = await museumService.getByOwner('u-defne')
    queryClient.setQueryData(museumKeys.owned('u-defne'), museum)
    const spy = vi.spyOn(exhibitionService, 'reorder').mockRejectedValueOnce(new Error('Bağlantı koptu'))
    const ids = museum?.exhibitions.map((entry) => entry.id) ?? []

    const { result } = renderHook(() => useReorderExhibitions('u-defne', 'm-kiyidan-kiyiya'), { wrapper })
    act(() => result.current.mutate([...ids].reverse()))

    await waitFor(() => expect(result.current.isError).toBe(true))
    const cached = queryClient.getQueryData<typeof museum>(museumKeys.owned('u-defne'))
    expect(cached?.exhibitions.map((entry) => entry.id)).toEqual(ids)
    spy.mockRestore()
  })
})
