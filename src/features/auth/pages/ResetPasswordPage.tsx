import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { Link, useSearchParams } from 'react-router'
import { Input } from '@/components/atoms/Input'
import { Spinner } from '@/components/atoms/Spinner'
import { Alert } from '@/components/molecules/Alert'
import { FormField } from '@/components/molecules/FormField'
import { Button } from '@/components/ui/button'
import { paths } from '@/app/router/paths'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { errorMessage } from '@/services/errors'
import { useResetPassword, useResetTarget } from '../api/authQueries'
import { AuthLayout } from '../components/AuthLayout'
import { AuthSwitch } from '../components/AuthSwitch'
import { PasswordStrength } from '../components/PasswordStrength'
import { resetPasswordSchema, type ResetPasswordValues } from '../schemas'

const EXPIRED_MESSAGE = 'Bağlantının süresi dolmuş. Yeni bir sıfırlama bağlantısı iste.'

export default function ResetPasswordPage() {
  useDocumentTitle('Yeni şifre belirle')
  const [params] = useSearchParams()
  const token = params.get('token') ?? ''
  const target = useResetTarget(token)
  const reset = useResetPassword()
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  })
  const password = useWatch({ control, name: 'password' })

  const onSubmit = handleSubmit(({ password: value }) => reset.mutate({ token, password: value }))
  const invalidLink = !token || target.isError

  return (
    <AuthLayout
      placardTitle="Yeni anahtar"
      placardMeta="Kapıyı yeniden açmak için bir adım kaldı."
      title="Yeni şifre belirle"
      description={
        target.data ? `${target.data.email} hesabı için yeni bir şifre seç.` : 'Hesabın için yeni bir şifre seç.'
      }
      footer={<AuthSwitch linkLabel="Girişe dön" to={paths.login} />}
    >
      {invalidLink ? (
        <Alert tone="error" title="Bağlantı geçersiz.">
          {target.isError ? errorMessage(target.error, EXPIRED_MESSAGE) : EXPIRED_MESSAGE}{' '}
          <Link to={paths.forgotPassword} className="font-medium underline underline-offset-2">
            Yeni bağlantı iste
          </Link>
        </Alert>
      ) : reset.isSuccess ? (
        <Alert tone="success" title="Şifren güncellendi.">
          Yeni şifrenle{' '}
          <Link to={paths.login} className="font-medium underline underline-offset-2">
            giriş yapabilirsin
          </Link>
          .
        </Alert>
      ) : (
        <form onSubmit={onSubmit} noValidate className="grid gap-4" aria-busy={target.isPending}>
          {reset.isError ? <Alert tone="error" title={errorMessage(reset.error)} /> : null}
          <FormField label="Yeni şifre" error={errors.password?.message} hint="En az 8 karakter, bir rakam ve bir büyük harf.">
            <Input type="password" autoComplete="new-password" {...register('password')} />
          </FormField>
          <PasswordStrength password={password} />
          <FormField label="Yeni şifre (tekrar)" error={errors.confirmPassword?.message}>
            <Input type="password" autoComplete="new-password" {...register('confirmPassword')} />
          </FormField>
          <Button type="submit" size="lg" className="mt-2 w-full" disabled={reset.isPending || target.isPending}>
            {reset.isPending ? <Spinner /> : null}
            {reset.isPending ? 'Şifre güncelleniyor' : 'Şifreyi güncelle'}
          </Button>
        </form>
      )}
    </AuthLayout>
  )
}
