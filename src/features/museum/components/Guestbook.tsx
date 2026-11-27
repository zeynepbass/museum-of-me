import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useLocation } from 'react-router'
import { toast } from 'sonner'
import { z } from 'zod'
import { Avatar } from '@/components/atoms/Avatar'
import { Skeleton } from '@/components/atoms/Skeleton'
import { Spinner } from '@/components/atoms/Spinner'
import { Textarea } from '@/components/atoms/Textarea'
import { FormField } from '@/components/molecules/FormField'
import { Button } from '@/components/ui/button'
import { paths } from '@/app/router/paths'
import { errorMessage } from '@/services/errors'
import type { ID, MuseumDetail } from '@/types/domain'
import { formatRelative } from '@/utils/format'
import { firstName, withDative } from '@/utils/turkish'
import { useAddGuestbookNote, useGuestbook } from '../api/visitorQueries'

const noteSchema = z.object({
  message: z.string().trim().min(3, 'Notun en az 3 karakter olmalı.').max(400, 'Not en fazla 400 karakter olabilir.'),
})

type NoteValues = z.infer<typeof noteSchema>

export function Guestbook({ museum, viewerId }: { museum: MuseumDetail; viewerId: ID | null }) {
  const location = useLocation()
  const notes = useGuestbook(museum.id)
  const addNote = useAddGuestbookNote(viewerId, museum.id)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NoteValues>({ resolver: zodResolver(noteSchema), defaultValues: { message: '' } })
  const ownerName = firstName(museum.owner.fullName)
  const isOwner = museum.userId === viewerId

  const onSubmit = handleSubmit(({ message }) =>
    addNote.mutate(message, {
      onSuccess: () => {
        reset()
        toast.success('Notun deftere yazıldı.')
      },
      onError: (error) => toast.error('Not bırakılamadı.', { description: errorMessage(error) }),
    }),
  )

  return (
    <section aria-labelledby="guestbook-title" className="bg-paper py-16 sm:py-24">
      <div className="shell grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-24">
        <div>
          <h2 id="guestbook-title" className="text-2xl sm:text-3xl">
            Ziyaretçi defteri
          </h2>
          <p className="mt-3 mb-8 text-ash">
            {isOwner ? 'Müzeni gezenlerin bıraktığı notlar.' : `Müzeyi gezdin mi? ${withDative(ownerName)} bir not bırak.`}
          </p>
          {viewerId && !isOwner ? (
            <form onSubmit={onSubmit} noValidate className="grid justify-items-start gap-4">
              <FormField label="Notun" error={errors.message?.message} className="w-full">
                <Textarea placeholder="Bu müzede bana en çok dokunan salon…" {...register('message')} />
              </FormField>
              <Button type="submit" disabled={addNote.isPending} className="max-sm:w-full">
                {addNote.isPending ? <Spinner /> : null}
                {addNote.isPending ? 'Bırakılıyor' : 'Notu bırak'}
              </Button>
            </form>
          ) : !viewerId ? (
            <Button asChild variant="outline">
              <Link to={`${paths.login}?redirect=${encodeURIComponent(location.pathname)}`}>Not bırakmak için giriş yap</Link>
            </Button>
          ) : null}
        </div>

        <div aria-live="polite" aria-busy={notes.isPending}>
          {notes.isPending ? (
            <div className="grid gap-6">
              {[0, 1].map((index) => (
                <div key={index} className="flex gap-4">
                  <Skeleton className="size-10 rounded-full" />
                  <div className="grid flex-1 gap-2">
                    <Skeleton className="h-3.5 w-1/3" />
                    <Skeleton className="h-4 w-4/5" />
                  </div>
                </div>
              ))}
            </div>
          ) : notes.isError ? (
            <p role="alert" className="text-sm text-danger">
              Notlar yüklenemedi. Sayfayı yenileyip tekrar dene.
            </p>
          ) : notes.data.length === 0 ? (
            <p className="font-display text-lg text-ash">Defterin ilk sayfası boş. İlk notu sen bırak.</p>
          ) : (
            <ul>
              {notes.data.map((note) => (
                <li key={note.id} className="flex gap-4 border-b border-plaster py-6">
                  <Avatar src={note.author.avatar} name={note.author.fullName} decorative />
                  <div>
                    <b className="text-sm font-medium">{note.author.fullName}</b>
                    <time dateTime={note.createdAt} className="ml-3 text-xs text-ash">
                      {formatRelative(note.createdAt)}
                    </time>
                    <p className="mt-1 font-display text-md">{note.message}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
