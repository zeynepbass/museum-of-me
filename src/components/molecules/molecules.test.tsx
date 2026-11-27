import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Input } from '@/components/atoms/Input'
import { imageSrcSet } from '@/lib/images'
import { FormField } from './FormField'
import { Placard } from './Artwork'

describe('FormField', () => {
  it('links the label, hint and error to the control', () => {
    render(
      <FormField label="E-posta" hint="Giriş için kullanılır." error="Geçerli bir e-posta adresi gir.">
        <Input type="email" />
      </FormField>,
    )

    const input = screen.getByLabelText('E-posta')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Geçerli bir e-posta adresi gir. Giriş için kullanılır.')
  })

  it('does not mark a valid control as invalid', () => {
    render(
      <FormField label="Ad soyad">
        <Input />
      </FormField>,
    )
    expect(screen.getByLabelText('Ad soyad')).not.toHaveAttribute('aria-invalid')
  })
})

describe('Placard', () => {
  it('renders the wall label content', () => {
    render(<Placard title="Haliç'te bir akşam" meta="Ekim 2012, İstanbul" note="Okulun ilk haftası." />)
    expect(screen.getByText("Haliç'te bir akşam")).toBeInTheDocument()
    expect(screen.getByText('Okulun ilk haftası.')).toBeInTheDocument()
  })
})

describe('imageSrcSet', () => {
  it('returns responsive candidates for bundled large images', () => {
    expect(imageSrcSet('/images/travel-aegean-dusk.jpg')).toBe(
      '/images/travel-aegean-dusk-800.jpg 800w, /images/travel-aegean-dusk.jpg 1600w',
    )
  })

  it('skips avatars, artworks and uploaded images', () => {
    expect(imageSrcSet('/images/avatar-defne.jpg')).toBeUndefined()
    expect(imageSrcSet('data:image/jpeg;base64,abc')).toBeUndefined()
  })
})
