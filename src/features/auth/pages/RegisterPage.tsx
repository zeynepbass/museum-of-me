import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { Input } from '@/components/atoms/Input'
import { Spinner } from '@/components/atoms/Spinner'
import { Alert } from '@/components/molecules/Alert'
import { FormField } from '@/components/molecules/FormField'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { paths } from '@/app/router/paths'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { errorMessage } from '@/services/errors'
import { useRegister } from '../api/authQueries'
import { AuthLayout } from '../components/AuthLayout'
import { AuthSwitch } from '../components/AuthSwitch'
import { PasswordStrength } from '../components/PasswordStrength'
import { registerSchema, type RegisterValues } from '../schemas'

export default function RegisterPage() {
  useDocumentTitle('Kayıt ol')
  const registerUser = useRegister()
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', email: '', password: '', acceptTerms: false },
  })
  const password = useWatch({ control, name: 'password' })

  const onSubmit = handleSubmit(({ acceptTerms: _accepted, ...values }) => {
    registerUser.mutate(values)
  })

  return (
    <AuthLayout
      placardTitle="Kayıt"
      placardMeta="İlk salonun, ilk anınla açılır."
      title="Müzeni oluştur"
      description="Birkaç bilgiyle başla. Müzen yayınlayana kadar yalnızca sana görünür."
      footer={<AuthSwitch text="Zaten hesabın var mı?" linkLabel="Giriş yap" to={paths.login} />}
    >
      <form onSubmit={onSubmit} noValidate className="grid gap-4">
        {registerUser.isError ? <Alert tone="error" title={errorMessage(registerUser.error)} /> : null}
        <FormField label="Ad soyad" error={errors.fullName?.message}>
          <Input autoComplete="name" {...register('fullName')} />
        </FormField>
        <FormField label="E-posta" error={errors.email?.message}>
          <Input type="email" autoComplete="email" {...register('email')} />
        </FormField>
        <FormField
          label="Şifre"
          error={errors.password?.message}
          hint="En az 8 karakter, bir rakam ve bir büyük harf."
        >
          <Input type="password" autoComplete="new-password" {...register('password')} />
        </FormField>
        <PasswordStrength password={password} />
        <Controller
          control={control}
          name="acceptTerms"
          render={({ field, fieldState }) => (
            <div className="grid gap-1.5">
              <div className="flex items-start gap-2.5 text-sm">
                <Checkbox
                  id="accept-terms"
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(checked === true)}
                  aria-invalid={fieldState.error ? true : undefined}
                  aria-describedby={fieldState.error ? 'terms-error' : undefined}
                />
                <label htmlFor="accept-terms">Kullanım koşullarını ve gizlilik politikasını kabul ediyorum.</label>
              </div>
              {fieldState.error ? (
                <span id="terms-error" className="text-xs text-danger">
                  {fieldState.error.message}
                </span>
              ) : null}
            </div>
          )}
        />
        <Button type="submit" size="lg" className="mt-2 w-full" disabled={registerUser.isPending}>
          {registerUser.isPending ? <Spinner /> : null}
          {registerUser.isPending ? 'Hesap oluşturuluyor' : 'Hesabımı oluştur'}
        </Button>
      </form>
    </AuthLayout>
  )
}
