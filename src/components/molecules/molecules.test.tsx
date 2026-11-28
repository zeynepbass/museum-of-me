import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Input } from '@/components/atoms/Input'
import { imageSrcSet } from '@/lib/images'
import { FormField } from './FormField'
import { Placard } from './Artwork'

describe('FormField', () => {
  it('etiketi, ipucunu ve hatayı kontrole bağlar', () => {
    render(
      <FormField label="E-posta" hint="Giriş için kullanılır." error="Geçerli bir e-posta adresi gir.">
        <Input type="email" />
      </FormField>,
    )

    const input = screen.getByLabelText('E-posta')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Geçerli bir e-posta adresi gir. Giriş için kullanılır.')
  })

  it('geçerli kontrolü geçersiz olarak işaretlemez', () => {
    render(
      <FormField label="Ad soyad">
        <Input />
      </FormField>,
    )
    expect(screen.getByLabelText('Ad soyad')).not.toHaveAttribute('aria-invalid')
  })
})

describe('Placard', () => {
  it('duvar etiketi içeriğini gösterir', () => {
    render(<Placard title="Haliç'te bir akşam" meta="Ekim 2012, İstanbul" note="Okulun ilk haftası." />)
    expect(screen.getByText("Haliç'te bir akşam")).toBeInTheDocument()
    expect(screen.getByText('Okulun ilk haftası.')).toBeInTheDocument()
  })
})

describe('imageSrcSet', () => {
  it('projedeki büyük görseller için duyarlı varyantlar döndürür', () => {
    expect(imageSrcSet('/images/travel-aegean-dusk.jpg')).toBe(
      '/images/travel-aegean-dusk-800.jpg 800w, /images/travel-aegean-dusk.jpg 1600w',
    )
  })

  it('avatarları, eserleri ve yüklenen görselleri atlar', () => {
    expect(imageSrcSet('/images/avatar-defne.jpg')).toBeUndefined()
    expect(imageSrcSet('data:image/jpeg;base64,abc')).toBeUndefined()
  })
})
