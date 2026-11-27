import { QueryClientProvider } from '@tanstack/react-query'
import { act, fireEvent, renderHook, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactNode } from 'react'
import { Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { Toaster } from '@/components/ui/sonner'
import { useReorderMemories } from '@/features/memories/api/memoryMutations'
import { museumKeys } from '@/features/museum/api/museumQueries'
import { createQueryClient } from '@/lib/queryClient'
import { resetDatabase } from '@/services/db'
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

describe('memories', () => {
  it('adds a memory with a library image to the selected room', async () => {
    renderStudio()
    await userEvent.click(await screen.findByRole('button', { name: 'Anı ekle' }))
    await userEvent.click(screen.getByRole('button', { name: 'Anıyı ekle' }))
    expect(await screen.findByText('Anı için bir görsel seç ya da yükle.')).toBeInTheDocument()
    expect(screen.getByText('Anının bir başlığı olmalı.')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Hazır görsellerden seç' }))
    await userEvent.click(screen.getByRole('button', { name: 'Sisli dağ sıraları' }))
    expect(screen.getByLabelText('Görsel açıklaması')).toHaveValue('Sisli dağ sıraları')
    await userEvent.type(screen.getByLabelText('Başlık'), 'Uludağ kampı')
    fireEvent.change(screen.getByLabelText('Tarih'), { target: { value: '2021-01' } })
    await userEvent.type(screen.getByLabelText('Yer'), 'Bursa')
    await userEvent.type(screen.getByLabelText('Duvar etiketi'), 'Karda kurulan ilk çadır.')
    await userEvent.click(screen.getByRole('button', { name: 'Anıyı ekle' }))

    expect(await screen.findByText('Anı duvara asıldı.')).toBeInTheDocument()
    const memories = (await museumService.getByOwner('u-defne'))?.exhibitions[0]?.memories ?? []
    expect(memories.at(-1)).toMatchObject({
      title: 'Uludağ kampı',
      date: '2021-01-01',
      location: 'Bursa',
      image: '/images/travel-mountains-mist.jpg',
      position: 4,
    })
  })

  it('rejects future dates', async () => {
    renderStudio()
    await userEvent.click(await screen.findByRole('button', { name: '“Babaannemin balkonu” anısını düzenle' }))
    fireEvent.change(screen.getByLabelText('Tarih'), { target: { value: '2999-01' } })
    await userEvent.click(screen.getByRole('button', { name: 'Anıyı kaydet' }))
    expect(await screen.findByText('Gelecekteki bir tarih seçilemez.')).toBeInTheDocument()
  })

  it('moves a memory to another room', async () => {
    renderStudio()
    await userEvent.click(await screen.findByRole('button', { name: '“Babaannemin balkonu” anısını düzenle' }))
    const roomSelect = screen.getByLabelText('Salon')
    const target = within(roomSelect).getByRole('option', { name: 'III · Atölye' }) as HTMLOptionElement
    await userEvent.selectOptions(roomSelect, target.value)
    await userEvent.click(screen.getByLabelText('Öne çıkan anılarda göster'))
    await userEvent.click(screen.getByRole('button', { name: 'Anıyı kaydet' }))

    expect(await screen.findByText('“Atölye” salonuna taşındı.')).toBeInTheDocument()
    const museum = await museumService.getByOwner('u-defne')
    expect(museum?.exhibitions[0]?.memories.map((entry) => entry.title)).not.toContain('Babaannemin balkonu')
    expect(museum?.exhibitions[2]?.memories.at(-1)).toMatchObject({ title: 'Babaannemin balkonu', isFeatured: true })
  })

  it('deletes a memory after confirmation', async () => {
    renderStudio()
    await userEvent.click(await screen.findByRole('button', { name: '“Pazar sabahı” anısını düzenle' }))
    await userEvent.click(screen.getByRole('button', { name: 'Anıyı sil' }))
    await userEvent.click(within(await screen.findByRole('alertdialog')).getByRole('button', { name: 'Anıyı sil' }))
    expect(await screen.findByText('Anı silindi.')).toBeInTheDocument()
    await waitFor(() =>
      expect(screen.queryByRole('button', { name: '“Pazar sabahı” anısını düzenle' })).not.toBeInTheDocument(),
    )
  })

  it('explains why an unsupported file cannot be uploaded', async () => {
    renderStudio()
    await screen.findByRole('button', { name: 'Anı ekle' })
    const input = screen.getByTestId('image-file-input')
    fireEvent.change(input, { target: { files: [new File(['x'], 'animasyon.gif', { type: 'image/gif' })] } })
    expect(await screen.findByText(/Yalnızca JPG, PNG veya WEBP/)).toBeInTheDocument()
  })
})

describe('useReorderMemories', () => {
  it('persists the new order inside a room', async () => {
    const queryClient = createQueryClient()
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    )
    const museum = await museumService.getByOwner('u-defne')
    queryClient.setQueryData(museumKeys.owned('u-defne'), museum)
    const room = museum?.exhibitions[1]
    const ids = room?.memories.map((entry) => entry.id) ?? []
    const reordered = [ids[3], ids[0], ids[1], ids[2]].filter((id): id is string => Boolean(id))

    const { result } = renderHook(() => useReorderMemories('u-defne'), { wrapper })
    act(() => result.current.mutate({ exhibitionId: room?.id ?? '', orderedIds: reordered }))
    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    const saved = await museumService.getByOwner('u-defne')
    expect(saved?.exhibitions[1]?.memories.map((entry) => entry.id)).toEqual(reordered)
  })
})
