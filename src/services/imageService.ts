import { ServiceError } from './errors'

export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024
const MAX_DIMENSION = 1600
const QUALITY = 0.82

export function validateImageFile(file: File): void {
  if (!(ACCEPTED_IMAGE_TYPES as readonly string[]).includes(file.type)) {
    throw new ServiceError('VALIDATION', 'Görsel yüklenemedi. Yalnızca JPG, PNG veya WEBP dosyaları kabul edilir.')
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new ServiceError('VALIDATION', "Görsel yüklenemedi. Dosya 10 MB'tan büyük. Daha küçük bir görsel seç.")
  }
}

export async function prepareImage(file: File): Promise<string> {
  validateImageFile(file)
  let bitmap: ImageBitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    throw new ServiceError('VALIDATION', 'Görsel okunamadı. Dosya bozuk olabilir, başka bir görsel seç.')
  }
  const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height))
  const width = Math.round(bitmap.width * scale)
  const height = Math.round(bitmap.height * scale)
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) {
    bitmap.close()
    throw new ServiceError('VALIDATION', 'Görsel işlenemedi. Tarayıcın bu işlemi desteklemiyor olabilir.')
  }
  context.drawImage(bitmap, 0, 0, width, height)
  bitmap.close()
  return canvas.toDataURL('image/jpeg', QUALITY)
}
