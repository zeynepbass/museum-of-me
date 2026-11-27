import { Spinner } from '@/components/atoms/Spinner'

export function PageLoader() {
  return (
    <div aria-live="polite" aria-busy="true" className="grid min-h-[60vh] place-items-center text-ash">
      <span className="flex items-center gap-3 text-sm">
        <Spinner />
        Salon hazırlanıyor
      </span>
    </div>
  )
}
