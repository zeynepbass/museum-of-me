import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { Input } from '@/components/atoms/Input'
import { Textarea } from '@/components/atoms/Textarea'
import { FormField } from '@/components/molecules/FormField'
import { ImagePicker } from '@/components/organisms/ImagePicker'
import { Button } from '@/components/ui/button'
import { exhibitionSchema, type ExhibitionValues } from '../schemas'
import { WallColorPicker } from './WallColorPicker'

type ExhibitionFormProps = {
  id: string
  defaultValues: ExhibitionValues
  onSubmit: (values: ExhibitionValues) => void
  onDirtyChange?: (dirty: boolean) => void
}

export function ExhibitionForm({ id, defaultValues, onSubmit, onDirtyChange }: ExhibitionFormProps) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isDirty },
  } = useForm<ExhibitionValues>({ resolver: zodResolver(exhibitionSchema), defaultValues })
  const description = useWatch({ control, name: 'description' })
  const coverImage = useWatch({ control, name: 'coverImage' })

  useEffect(() => {
    onDirtyChange?.(isDirty)
  }, [isDirty, onDirtyChange])

  return (
    <form id={id} onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
      <FormField label="Salon adı" error={errors.title?.message} hint="Ziyaretçiler bu adı görür.">
        <Input placeholder="Örneğin İlk Yolculuklar" {...register('title')} />
      </FormField>
      <FormField label="Salon açıklaması" error={errors.description?.message} hint={`${description.length} / 400`}>
        <Textarea {...register('description')} />
      </FormField>
      <Controller
        control={control}
        name="wallColor"
        render={({ field }) => <WallColorPicker value={field.value} onChange={field.onChange} />}
      />
      <Controller
        control={control}
        name="coverImage"
        render={({ field }) => (
          <ImagePicker label="Salon kapağı (isteğe bağlı)" value={field.value} onChange={(src) => field.onChange(src)} />
        )}
      />
      {coverImage ? (
        <Button
          variant="ghost"
          size="sm"
          className="justify-self-start"
          onClick={() => setValue('coverImage', null, { shouldDirty: true })}
        >
          Kapağı kaldır, yalnızca duvar rengini göster
        </Button>
      ) : null}
    </form>
  )
}
