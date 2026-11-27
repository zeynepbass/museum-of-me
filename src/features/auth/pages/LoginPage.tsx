import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { Input } from '@/components/atoms/Input'
import { Spinner } from '@/components/atoms/Spinner'
import { Alert } from '@/components/molecules/Alert'
import { FormField } from '@/components/molecules/FormField'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { paths } from '@/app/router/paths'
import { DEMO_CREDENTIALS } from '@/data/seed'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { errorMessage } from '@/services/errors'
import { useLogin } from '../api/authQueries'
import { AuthLayout } from '../components/AuthLayout'
import { AuthSwitch } from '../components/AuthSwitch'
import { DemoNotice } from '../components/DemoNotice'
import { loginSchema, type LoginValues } from '../schemas'

export default function LoginPage() {
  useDocumentTitle('Giriş yap')
  const login = useLogin()
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', remember: true },
  })

  const onSubmit = handleSubmit((values) => {
    login.mutate(values)
  })

  const fillDemo = () => {
    setValue('email', DEMO_CREDENTIALS.email, { shouldValidate: true })
    setValue('password', DEMO_CREDENTIALS.password, { shouldValidate: true })
  }

  return (
    <AuthLayout
      placardTitle="Giriş"
      placardMeta="Müzenin kapısı. Salonların seni bekliyor."
      title="Tekrar hoş geldin."
      description="Müzene devam etmek için giriş yap."
      footer={<AuthSwitch text="Hesabın yok mu?" linkLabel="Kayıt ol" to={paths.register} />}
    >
      <form onSubmit={onSubmit} noValidate className="grid gap-4">
        {login.isError ? <Alert tone="error" title={errorMessage(login.error)} /> : null}
        <FormField label="E-posta" error={errors.email?.message}>
          <Input type="email" autoComplete="email" {...register('email')} />
        </FormField>
        <FormField
          label="Şifre"
          error={errors.password?.message}
          labelAction={
            <Link to={paths.forgotPassword} className="border-b border-stone pb-0.5 text-sm text-ash hover:text-charcoal">
              Şifremi unuttum
            </Link>
          }
        >
          <Input type="password" autoComplete="current-password" {...register('password')} />
        </FormField>
        <Controller
          control={control}
          name="remember"
          render={({ field }) => (
            <div className="flex items-start gap-2.5 text-sm">
              <Checkbox
                id="remember"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
              />
              <label htmlFor="remember">Beni hatırla</label>
            </div>
          )}
        />
        <Button type="submit" size="lg" className="mt-2 w-full" disabled={login.isPending}>
          {login.isPending ? <Spinner /> : null}
          {login.isPending ? 'Giriş yapılıyor' : 'Giriş yap'}
        </Button>
      </form>
      <DemoNotice>
        Hesaplar yalnızca bu tarayıcıda saklanır. Örnek müzeyi düzenlemek için{' '}
        <button type="button" onClick={fillDemo} className="font-medium underline underline-offset-2">
          demo hesabını kullan
        </button>{' '}
        ({DEMO_CREDENTIALS.email}).
      </DemoNotice>
    </AuthLayout>
  )
}
