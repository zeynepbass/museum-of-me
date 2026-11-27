import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { Input } from '@/components/atoms/Input'
import { Spinner } from '@/components/atoms/Spinner'
import { Alert } from '@/components/molecules/Alert'
import { FormField } from '@/components/molecules/FormField'
import { Button } from '@/components/ui/button'
import { paths } from '@/app/router/paths'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { errorMessage } from '@/services/errors'
import { useRequestPasswordReset } from '../api/authQueries'
import { AuthLayout } from '../components/AuthLayout'
import { DemoNotice } from '../components/DemoNotice'
import { forgotPasswordSchema, type ForgotPasswordValues } from '../schemas'

export default function ForgotPasswordPage() {
  useDocumentTitle('Şifreni sıfırla')
  const request = useRequestPasswordReset()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({ resolver: zodResolver(forgotPasswordSchema), defaultValues: { email: '' } })

  const onSubmit = handleSubmit(({ email }) => request.mutate(email))
  const token = request.data?.token

  return (
    <AuthLayout
      placardTitle="Kayıp anahtar"
      placardMeta="Her müzenin yedek bir anahtarı vardır."
      title="Şifreni sıfırla"
      description="Hesabına bağlı e-posta adresini gir, sana bir sıfırlama bağlantısı gönderelim."
      footer={
        <Link to={paths.login} className="inline-flex items-center gap-1.5 font-medium text-burgundy hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Girişe dön
        </Link>
      }
    >
      <form onSubmit={onSubmit} noValidate className="grid gap-4">
        <FormField label="E-posta" error={errors.email?.message}>
          <Input type="email" autoComplete="email" {...register('email')} />
        </FormField>
        <Button type="submit" size="lg" className="mt-2 w-full" disabled={request.isPending}>
          {request.isPending ? <Spinner /> : null}
          {request.isPending ? 'Bağlantı gönderiliyor' : 'Bağlantı gönder'}
        </Button>
      </form>

      {request.isError ? <Alert tone="error" title={errorMessage(request.error)} className="mt-5" /> : null}
      {request.isSuccess ? (
        <>
          <Alert tone="success" title="Bağlantı gönderildi." className="mt-5">
            {request.variables} adresi kayıtlıysa bir sıfırlama bağlantısı oluşturuldu. Bağlantı 30 dakika geçerli.
          </Alert>
          <DemoNotice>
            Bu sürümde e-posta gönderilmez.{' '}
            {token ? (
              <Link
                to={`${paths.resetPassword}?token=${encodeURIComponent(token)}`}
                className="font-medium underline underline-offset-2"
              >
                Sıfırlama bağlantısını aç
              </Link>
            ) : (
              'Bu adrese bağlı bir hesap olmadığı için bağlantı oluşturulmadı.'
            )}
          </DemoNotice>
        </>
      ) : null}
    </AuthLayout>
  )
}
