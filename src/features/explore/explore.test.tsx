import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes, useLocation } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { resetDatabase } from '@/services/db'
import { renderWithProviders } from '@/test/renderWithProviders'
import ExplorePage from './pages/ExplorePage'

function LocationProbe() {
  const location = useLocation()
  return <output data-testid="location">{location.search}</output>
}

function renderExplore(route = '/explore') {
  return renderWithProviders(
    <Routes>
      <Route
        path="/explore"
        element={
          <>
            <ExplorePage />
            <LocationProbe />
          </>
        }
      />
    </Routes>,
    { route },
  )
}

const titles = (section: HTMLElement) =>
  within(section)
    .getAllByRole('heading', { level: 3 })
    .map((heading) => heading.textContent)

beforeEach(async () => {
  await resetDatabase()
})

describe('keşfet', () => {
  it('haftanın müzesini, yeni müzeleri, popüler salonları ve tüm müzeleri gösterir', async () => {
    renderExplore()
    expect(await screen.findAllByRole('heading', { name: 'Kıyıdan Kıyıya', level: 3 })).not.toHaveLength(0)
    expect(await screen.findByText('İnsanların hayatlarından kurduğu 8 müze. Bir konu seç ya da bir isim ara.')).toBeInTheDocument()
    const popular = (await screen.findByRole('heading', { name: 'Popüler salonlar' })).closest('section') as HTMLElement
    expect(await within(popular).findByText('İlk Yolculuklar')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Yolculuk · 3' })).toBeInTheDocument()
  })

  it('salon başlığı ve sahip adına göre arar, sorguyu URL\'de tutar', async () => {
    renderExplore()
    await userEvent.type(await screen.findByLabelText('Müze, salon ya da kişi ara'), 'jüri')
    const results = (await screen.findByRole('heading', { name: '“jüri”', level: 2 })).closest('section') as HTMLElement
    await waitFor(() => expect(titles(results)).toEqual(['Mimarlık Okulu Yılları']))
    expect(screen.getByTestId('location')).toHaveTextContent('?q=j%C3%BCri')

    await userEvent.clear(screen.getByLabelText('Müze, salon ya da kişi ara'))
    await userEvent.type(screen.getByLabelText('Müze, salon ya da kişi ara'), 'Elif')
    const byOwner = (await screen.findByRole('heading', { name: '“Elif”', level: 2 })).closest('section') as HTMLElement
    await waitFor(() => expect(titles(byOwner)).toEqual(['Annemin Evi']))
  })

  it('URL\'deki kategoriye göre filtreler ve sonuçları sıralar', async () => {
    renderExplore('/explore?kategori=travel')
    const results = (await screen.findByRole('heading', { name: 'Yolculuk', level: 2 })).closest('section') as HTMLElement
    await waitFor(() => expect(titles(results)).toEqual(['Kıyıdan Kıyıya', 'Bir Şehri Sevmek', 'Çölde Kırk Gün']))
    expect(screen.getByRole('button', { name: 'Yolculuk · 3' })).toHaveAttribute('aria-pressed', 'true')

    await userEvent.click(screen.getByRole('button', { name: /Sırala: En çok ziyaret edilen/ }))
    await userEvent.click(await screen.findByRole('menuitemradio', { name: 'En yeni' }))
    await waitFor(() => expect(titles(results)).toEqual(['Çölde Kırk Gün', 'Bir Şehri Sevmek', 'Kıyıdan Kıyıya']))
    expect(screen.getByTestId('location')).toHaveTextContent('sirala=newest')
  })

  it('boş durumu gösterir ve tüm filtreleri temizler', async () => {
    renderExplore('/explore?q=yolculuk%20sanat&kategori=art')
    expect(await screen.findByRole('heading', { name: '“yolculuk sanat” · Sanat için müze bulunamadı' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Filtreleri temizle' }))
    expect(await screen.findByRole('heading', { name: 'Yeni açılanlar' })).toBeInTheDocument()
    expect(screen.getByLabelText('Müze, salon ya da kişi ara')).toHaveValue('')
    expect(screen.getByTestId('location')).toHaveTextContent('')
  })
})
