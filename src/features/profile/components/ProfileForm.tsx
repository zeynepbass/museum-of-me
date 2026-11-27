import { zodResolver } from '@hookform/resolvers/zod'
import { Upload } from 'lucide-react'
import { useCallback, useRef } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { toast } from 'sonner'
import { Avatar } from '@/components/atoms/Avatar'
import { InstagramIcon } from '@/components/atoms/InstagramIcon'
import { Input } from '@/components/atoms/Input'
import { Spinner } from '@/components/atoms/Spinner'
import { Textarea } from '@/components/atoms/Textarea'
import { Alert } from '@/components/molecules/Alert'
import { FormField } from '@/components/molecules/FormField'
import { Button } from '@/components/ui/button'
import { useImageUpload } from '@/hooks/useImageUpload'
import { errorMessage } from '@/services/errors'
import type { User } from '@/types/domain'
import { useUpdateProfile } from '../api/profileQueries'
import { profileSchema, type ProfileValues } from '../schemas'
import { buildSocials, instagramHandle } from '../socials'

function toValues(user: User): ProfileValues {
  return {
    avatar: user.avatar,
    fullName: user.fullName,
    username: user.username,
    bio: user.bio,
    location: user.location,
    website: user.website,
    instagram: instagramHandle(user),
  }
}

export function ProfileForm({ user }: { user: User }) {
  const update = useUpdateProfile(user.id)
  const fileRef = useRef<HTMLInputElement>(null)
  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors, isDirty },
  } = useForm<ProfileValues>({ resolver: zodResolver(profileSchema), defaultValues: toValues(user) })
  const bio = useWatch({ control, name: 'bio' })
  const fullName = useWatch({ control, name: 'fullName' })

  const handleImage = useCallback(
    (dataUrl: string) => setValue('avatar', dataUrl, { shouldDirty: true }),
    [setValue],
  )
  const { upload, isProcessing, error: uploadError } = useImageUpload(handleImage)

  const onSubmit = handleSubmit((values) => {
    update.mutate(
      {
        fullName: values.fullName,
        username: values.username,
        bio: values.bio,
        location: values.location,
        website: values.website,
        avatar: values.avatar,
        socials: buildSocials(user.socials, values),
      },
      {
        onSuccess: (saved) => {
          reset(toValues(saved))
          toast.success('Profilin kaydedildi.')
        },
      },
    )
  })

  return (
    <form onSubmit={onSubmit} noValidate className="grid max-w-[640px] gap-5">
      {update.isError ? <Alert tone="error" title={errorMessage(update.error)} /> : null}
      <Controller
        control={control}
        name="avatar"
        render={({ field }) => (
          <div className="flex items-center gap-6">
            <Avatar src={field.value} name={fullName || user.fullName} size="lg" />
            <div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()} disabled={isProcessing}>
                  {isProcessing ? <Spinner /> : <Upload aria-hidden="true" />}
                  Yeni fotoğraf yükle
                </Button>
                {field.value ? (
                  <Button variant="ghost" size="sm" onClick={() => field.onChange(null)}>
                    Fotoğrafı kaldır
                  </Button>
                ) : null}
              </div>
              <span className="mt-1.5 block text-xs text-ash">Kare, en az 400 × 400 piksel.</span>
              {uploadError ? (
                <span role="alert" className="mt-1.5 block text-xs text-danger">
                  {uploadError}
                </span>
              ) : null}
              <input
                ref={fileRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
                onChange={(event) => {
                  void upload(event.target.files?.[0])
                  event.target.value = ''
                }}
              />
            </div>
          </div>
        )}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Ad soyad" error={errors.fullName?.message}>
          <Input autoComplete="name" {...register('fullName')} />
        </FormField>
        <FormField label="Kullanıcı adı" error={errors.username?.message}>
          <Input autoComplete="username" {...register('username')} />
        </FormField>
      </div>
      <FormField label="Biyografi" error={errors.bio?.message} hint={`${bio.length} / 300`}>
        <Textarea {...register('bio')} />
      </FormField>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Konum" error={errors.location?.message}>
          <Input autoComplete="address-level2" {...register('location')} />
        </FormField>
        <FormField label="Instagram" error={errors.instagram?.message}>
          <Input icon={<InstagramIcon />} placeholder="kullaniciadi" {...register('instagram')} />
        </FormField>
      </div>
      <FormField label="Web sitesi" error={errors.website?.message}>
        <Input type="url" inputMode="url" placeholder="https://" {...register('website')} />
      </FormField>
      <div className="flex justify-end gap-3 [&>*]:max-sm:flex-1">
        <Button variant="ghost" onClick={() => reset(toValues(user))} disabled={!isDirty || update.isPending}>
          Vazgeç
        </Button>
        <Button type="submit" disabled={update.isPending}>
          {update.isPending ? <Spinner /> : null}
          {update.isPending ? 'Kaydediliyor' : 'Profili kaydet'}
        </Button>
      </div>
    </form>
  )
}
