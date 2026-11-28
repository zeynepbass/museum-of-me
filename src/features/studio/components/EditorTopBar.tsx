import { Check, Eye, LoaderCircle } from 'lucide-react'
import { Link } from 'react-router'
import { Wordmark } from '@/components/atoms/Wordmark'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { paths } from '@/app/router/paths'
import type { MuseumDetail } from '@/types/domain'
import { EDITOR_FORM_ID } from '../types'

type EditorTopBarProps = {
  museum: MuseumDetail
  crumb: string | null
  hasForm: boolean
  isDirty: boolean
  isSaving: boolean
  isPublishing: boolean
  onPublishChange: (isPublic: boolean) => void
}

export function EditorTopBar({
  museum,
  crumb,
  hasForm,
  isDirty,
  isSaving,
  isPublishing,
  onPublishChange,
}: EditorTopBarProps) {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-2 border-b border-stone bg-paper px-4 sm:gap-3 md:gap-6 md:px-6">
      <Wordmark className="text-[1.05rem] sm:text-xl" />
      <div className="hidden gap-2 text-sm xl:flex">
        <span className="text-ash">{museum.title}</span>
        {crumb ? (
          <>
            <span className="text-ash">/</span>
            <b className="font-medium">{crumb}</b>
          </>
        ) : null}
      </div>
      <p aria-live="polite" className="ml-auto hidden text-xs md:block">
        {isSaving ? (
          <span className="inline-flex items-center gap-1.5 text-ash">
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            Kaydediliyor
          </span>
        ) : isDirty ? (
          <span className="text-brass-ink">Kaydedilmemiş değişiklikler var</span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-success">
            <Check className="size-4" aria-hidden="true" />
            Tüm değişiklikler kaydedildi
          </span>
        )}
      </p>
      <div className="ml-auto flex items-center gap-2 sm:gap-3 md:ml-0">
        <div className="flex items-center gap-2 text-sm md:mr-3">
          <Switch
            id="publish-switch"
            checked={museum.isPublic}
            disabled={isPublishing}
            onCheckedChange={onPublishChange}
            aria-label={museum.isPublic ? 'Müze yayında. Yayından kaldır' : 'Müze taslak. Yayınla'}
          />
          <label htmlFor="publish-switch" className="hidden md:inline">
            {museum.isPublic ? 'Yayında' : 'Taslak'}
          </label>
        </div>
        <Button asChild variant="outline" size="sm" className="max-sm:hidden">
          <Link to={paths.museum(museum.slug)}>
            <Eye aria-hidden="true" />
            Önizle
          </Link>
        </Button>
        <Button type="submit" form={EDITOR_FORM_ID} size="sm" className="max-sm:px-3" disabled={!hasForm || !isDirty || isSaving}>
          <span className="sm:hidden">Kaydet</span>
          <span className="max-sm:hidden">Değişiklikleri kaydet</span>
        </Button>
      </div>
    </header>
  )
}
