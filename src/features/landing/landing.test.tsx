import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { resetDatabase } from '@/services/db'
import { renderWithProviders } from '@/test/renderWithProviders'
import { DiscoverSection } from './components/DiscoverSection'
import { FeaturedSection } from './components/FeaturedSection'

beforeEach(async () => {
  await resetDatabase()
})

describe('açılış sayfası bölümleri', () => {
  it('örnek müze dışındaki öne çıkan müzeleri gösterir', async () => {
    renderWithProviders(<FeaturedSection />)
    expect(await screen.findByRole('heading', { name: 'Bir Şehri Sevmek' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Kıyıdan Kıyıya' })).not.toBeInTheDocument()
  })

  it('müzeleri kategoriye göre filtreler', async () => {
    renderWithProviders(<DiscoverSection />)
    const list = await screen.findByRole('list')
    expect(within(list).getByRole('heading', { name: 'Annemin Evi' })).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Sanat' }))

    expect(await screen.findByRole('heading', { name: 'Renklerle Bir Yıl' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Annemin Evi' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sanat' })).toHaveAttribute('aria-pressed', 'true')
  })
})
