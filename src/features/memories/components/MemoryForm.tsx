import { zodResolver } from '@hookform/resolvers/zod'
import { MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { Input } from '@/components/atoms/Input'
import { Select } from '@/components/atoms/Select'
import { Textarea } from '@/components/atoms/Textarea'
import { FormField } from '@/components/molecules/FormField'
import { ImagePicker } from '@/components/organisms/ImagePicker'
import { Checkbox } from '@/components/ui/checkbox'
import type { Exhibition } from '@/types/domain'
import { currentMonthInputValue } from '@/utils/format'
import { toRoman } from '@/utils/roman'
import { memorySchema, type MemoryValues } from '../schemas'

type MemoryFormProps = {
  id: string
  rooms: Pick<Exhibition, 'id' | 'title' | 'position'>[]
  defaultValues: MemoryValues
  onSubmit: (values: MemoryValues) => void
  onDirtyChange?: (dirty: boolean) => void
}

export function MemoryForm({ id, rooms, defaultValues, onSubmit, onDirtyChange }: MemoryFormProps) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    getValues,
    formState: { errors, isDirty },
  } = useForm<MemoryValues>({ resolver: zodResolver(memorySchema), defaultValues })
  const description = useWatch({ control, name: 'description' })
  const [maxMonth] = useState(currentMonthInputValue)

  useEffect(() => {
    onDirtyChange?.(isDirty)
  }, [isDirty, onDirtyChange])

  return (
    <form id={id} onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
      <Controller
        control={control}
        name="image"
        render={({ field, fieldState }) => (
          <ImagePicker
            label="Görsel"
            aspect="artwork"
            value={field.value || null}
            error={fieldState.error?.message}
            onChange={(src, alt) => {
              field.onChange(src)
              if (!getValues('imageAlt')) setValue('imageAlt', alt, { shouldDirty: true })
            }}
          />
        )}
      />
      <FormField label="Başlık" error={errors.title?.message}>
        <Input placeholder="Örneğin Kaçkarlar'da sis" {...register('title')} />
      </FormField>
      <div className="grid gap-3 sm:grid-cols-2">
        <FormField label="Tarih" error={errors.month?.message}>
          <Input type="month" max={maxMonth} {...register('month')} />
        </FormField>
        <FormField label="Yer" error={errors.location?.message}>
          <Input icon={<MapPin />} placeholder="Şehir ya da mekân" {...register('location')} />
        </FormField>
      </div>
      <FormField label="Salon" error={errors.exhibitionId?.message}>
        <Select {...register('exhibitionId')}>
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>
              {toRoman(room.position + 1)} · {room.title}
            </option>
          ))}
        </Select>
      </FormField>
      <FormField
        label="Duvar etiketi"
        error={errors.description?.message}
        hint={`Etikette görünecek kısa hikâye. ${description.length} / 280`}
      >
        <Textarea {...register('description')} />
      </FormField>
      <FormField
        label="Görsel açıklaması"
        error={errors.imageAlt?.message}
        hint="Ekran okuyucu kullanan ziyaretçiler için görselde ne olduğunu kısaca anlat."
      >
        <Input {...register('imageAlt')} />
      </FormField>
      <Controller
        control={control}
        name="isFeatured"
        render={({ field }) => (
          <div className="flex items-start gap-2.5 text-sm">
            <Checkbox id={`${id}-featured`} checked={field.value} onCheckedChange={(checked) => field.onChange(checked === true)} />
            <label htmlFor={`${id}-featured`}>Öne çıkan anılarda göster</label>
          </div>
        )}
      />
    </form>
  )
}
