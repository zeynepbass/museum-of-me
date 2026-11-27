import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { paths } from '@/app/router/paths'

export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="bg-burgundy py-24 text-paper">
      <div className="shell flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <h2 id="cta-title" className="text-2xl sm:text-4xl">
          İlk salonunu bugün aç.
        </h2>
        <Button asChild variant="light" size="lg" className="max-sm:w-full">
          <Link to={paths.register}>Müzeni oluştur</Link>
        </Button>
      </div>
    </section>
  )
}
