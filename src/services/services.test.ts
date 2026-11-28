import { beforeEach, describe, expect, it } from 'vitest'
import { DEMO_CREDENTIALS } from '@/data/seed'
import { authService } from './authService'
import { resetDatabase } from './db'
import { exhibitionService } from './exhibitionService'
import { guestbookService } from './guestbookService'
import { validateImageFile } from './imageService'
import { memoryService } from './memoryService'
import { museumService } from './museumService'
import { userService } from './userService'

beforeEach(async () => {
  await resetDatabase()
})

describe('authService', () => {
  it('demo kullanıcıyla giriş yapar ve yanlış şifreyi reddeder', async () => {
    const user = await authService.login(DEMO_CREDENTIALS)
    expect(user.fullName).toBe('Defne Aksoy')
    await expect(authService.login({ ...DEMO_CREDENTIALS, password: 'yanlis' })).rejects.toMatchObject({
      code: 'UNAUTHORIZED',
    })
  })

  it('her e-posta için yalnızca bir kullanıcı kaydeder', async () => {
    const user = await authService.register({ fullName: 'Deniz Er', email: 'Deniz@Ornek.com', password: 'Gizli123' })
    expect(user.email).toBe('deniz@ornek.com')
    expect(user.username).toBe('denizer')
    await expect(
      authService.register({ fullName: 'Deniz Er', email: 'deniz@ornek.com', password: 'Gizli123' }),
    ).rejects.toMatchObject({ code: 'CONFLICT' })
  })

  it('geçerli token ile şifreyi yalnızca bir kez sıfırlar', async () => {
    const { token } = await authService.requestPasswordReset(DEMO_CREDENTIALS.email)
    expect(token).toBeTruthy()
    await authService.resetPassword({ token: token ?? '', password: 'YeniSifre9' })
    await expect(authService.login({ email: DEMO_CREDENTIALS.email, password: 'YeniSifre9' })).resolves.toBeTruthy()
    await expect(authService.resetPassword({ token: token ?? '', password: 'Baska123' })).rejects.toMatchObject({
      code: 'EXPIRED',
    })
  })

  it('kayıtlı olmayan e-postaları açığa çıkarmaz', async () => {
    await expect(authService.requestPasswordReset('yok@ornek.com')).resolves.toEqual({ token: null })
  })
})

describe('museumService', () => {
  it('herkese açık müzeleri salon başlığına göre arar ve kategoriye göre filtreler', async () => {
    const results = await museumService.list({ search: 'atölye' })
    expect(results.map((entry) => entry.slug)).toContain('kiyidan-kiyiya')
    const art = await museumService.list({ category: 'art' })
    expect(art.every((entry) => entry.category === 'art')).toBe(true)
    await expect(museumService.list({ search: 'yolculuk sanat' })).resolves.toEqual([])
  })

  it('gizli müzeleri diğer ziyaretçilerden saklar', async () => {
    const owner = await authService.register({ fullName: 'Ece Su', email: 'ece@ornek.com', password: 'Gizli123' })
    const museum = await museumService.create(owner.id, {
      title: 'Ece’nin Müzesi',
      description: 'Deneme',
      welcome: '',
      category: 'family',
      coverImage: '/images/gallery-hall-ivory.jpg',
    })
    await expect(museumService.getBySlug(museum.slug, null)).rejects.toMatchObject({ code: 'NOT_FOUND' })
    await expect(museumService.getBySlug(museum.slug, owner.id)).resolves.toMatchObject({ title: 'Ece’nin Müzesi' })
    await museumService.setVisibility(owner.id, museum.id, true)
    await expect(museumService.getBySlug(museum.slug, null)).resolves.toMatchObject({ isPublic: true })
  })

  it('kullanıcı başına bir müzeye izin verir, yalnızca sahibi düzenleyebilir', async () => {
    const input = { title: 'İkinci', description: '', welcome: '', category: 'art' as const, coverImage: '' }
    await expect(museumService.create('u-defne', input)).rejects.toMatchObject({ code: 'CONFLICT' })
    await expect(museumService.update('u-emre', 'm-kiyidan-kiyiya', { title: 'X' })).rejects.toMatchObject({
      code: 'FORBIDDEN',
    })
  })

  it('müzeyi salonları, anıları ve notlarıyla birlikte siler', async () => {
    await museumService.remove('u-defne', 'm-kiyidan-kiyiya')
    await expect(museumService.getByOwner('u-defne')).resolves.toBeNull()
    await expect(guestbookService.list('m-kiyidan-kiyiya')).resolves.toEqual([])
  })

  it('beğeniyi açıp kapatır', async () => {
    const first = await museumService.toggleLike('u-emre', 'm-kiyidan-kiyiya')
    const second = await museumService.toggleLike('u-emre', 'm-kiyidan-kiyiya')
    expect(first.liked).toBe(true)
    expect(second).toEqual({ liked: false, count: first.count - 1 })
  })
})

describe('salon ve anı servisleri', () => {
  it('salon oluşturur, sıralar ve siler', async () => {
    const created = await exhibitionService.create('u-defne', 'm-kiyidan-kiyiya', {
      title: 'Lizbon',
      description: '',
      wallColor: 'sage',
      coverImage: null,
    })
    expect(created.position).toBe(5)
    const before = await museumService.getByOwner('u-defne')
    const ids = before?.exhibitions.map((entry) => entry.id) ?? []
    await exhibitionService.reorder('u-defne', 'm-kiyidan-kiyiya', [...ids].reverse())
    const after = await museumService.getByOwner('u-defne')
    expect(after?.exhibitions[0]?.title).toBe('Lizbon')
    await exhibitionService.remove('u-defne', created.id)
    const final = await museumService.getByOwner('u-defne')
    expect(final?.exhibitions.map((entry) => entry.position)).toEqual([0, 1, 2, 3, 4])
  })

  it('anıyı salonlar arasında taşır ve sıra numaralarını boşluksuz tutar', async () => {
    const museum = await museumService.getByOwner('u-defne')
    const [first, second] = museum?.exhibitions ?? []
    const memory = first?.memories[0]
    if (!first || !second || !memory) throw new Error('Seed data is missing')
    await memoryService.update('u-defne', memory.id, { exhibitionId: second.id })
    const updated = await museumService.getByOwner('u-defne')
    expect(updated?.exhibitions[0]?.memories.map((entry) => entry.position)).toEqual([0, 1, 2])
    expect(updated?.exhibitions[1]?.memories.at(-1)?.id).toBe(memory.id)
  })

  it('diğer kullanıcıların düzenlemelerini reddeder', async () => {
    await expect(memoryService.remove('u-emre', 'mem-0-0-0')).rejects.toMatchObject({ code: 'FORBIDDEN' })
  })
})

describe('userService', () => {
  it('alınmış kullanıcı adını reddeder', async () => {
    await expect(
      userService.updateProfile('u-defne', {
        fullName: 'Defne Aksoy',
        username: 'emrekaya',
        bio: '',
        location: '',
        website: '',
        avatar: null,
        socials: [],
      }),
    ).rejects.toMatchObject({ code: 'CONFLICT' })
  })
})

describe('validateImageFile', () => {
  it('desteklenmeyen ve çok büyük dosyaları reddeder', () => {
    expect(() => validateImageFile(new File(['x'], 'a.gif', { type: 'image/gif' }))).toThrow('JPG, PNG veya WEBP')
    const big = new File([new Uint8Array(10 * 1024 * 1024 + 1)], 'b.jpg', { type: 'image/jpeg' })
    expect(() => validateImageFile(big)).toThrow("10 MB'tan büyük")
  })
})
