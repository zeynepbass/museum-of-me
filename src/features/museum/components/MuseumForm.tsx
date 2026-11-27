import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { Input } from '@/components/atoms/Input'
import { Select } from '@/components/atoms/Select'
import { Textarea } from '@/components/atoms/Textarea'
import { FormField } from '@/components/molecules/FormField'
import { ImagePicker } from '@/components/organisms/ImagePicker'
import { CATEGORY_OPTIONS } from '@/lib/categories'
import { museumSchema, type MuseumValues } from '../schemas'

type MuseumFormProps = {
  id: string
  defaultValues: MuseumValues
  onSubmit: (values: MuseumValues) => void
  onDirtyChange?: (dirty: boolean) => void
}

export function MuseumForm({ id, defaultValues, onSubmit, onDirtyChange }: MuseumFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isDirty },
  } = useForm<MuseumValues>({ resolver: zodResolver(museumSchema), defaultValues })
  const description = useWatch({ control, name: 'description' })

  useEffect(() => {
    onDirtyChange?.(isDirty)
  }, [isDirty, onDirtyChange])

  return (
    <form id={id} onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
      <FormField label="Müze adı" error={errors.title?.message} hint="Ziyaretçiler bu adı görür.">
        <Input {...register('title')} />
      </FormField>
      <FormField
        label="Kısa açıklama"
        error={errors.description?.message}
        hint={`Kapakta görünür. ${description.length} / 220`}
      >
        <Textarea rows={3} className="min-h-[88px]" {...register('description')} />
      </FormField>
      <FormField label="Karşılama metni" error={errors.welcome?.message} hint="Müzenin girişinde, salon planının yanında görünür.">
        <Textarea {...register('welcome')} />
      </FormField>
      <FormField label="Kategori" error={errors.category?.message}>
        <Select {...register('category')}>
          {CATEGORY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </FormField>
      <Controller
        control={control}
        name="coverImage"
        render={({ field, fieldState }) => (
          <ImagePicker
            label="Kapak görseli"
            value={field.value || null}
            onChange={(src) => field.onChange(src)}
            error={fieldState.error?.message}
          />
        )}
      />
    </form>
  )
}
