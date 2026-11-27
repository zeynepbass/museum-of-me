import { Link, Outlet } from 'react-router'
import { MobileMenu, type NavItem } from '@/components/organisms/MobileMenu'
import { SiteFooter } from '@/components/organisms/SiteFooter'
import { SiteHeader } from '@/components/organisms/SiteHeader'
import { Button } from '@/components/ui/button'
import { paths } from '@/app/router/paths'
import { EXAMPLE_MUSEUM_SLUG } from '@/lib/constants'

const GUEST_LINKS: NavItem[] = [
  { label: 'Keşfet', to: paths.explore },
  { label: 'Nasıl çalışır', to: '/#nasil' },
  { label: 'Örnek müze', to: paths.museum(EXAMPLE_MUSEUM_SLUG) },
]

export function PublicLayout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-control bg-charcoal px-4 py-2 text-sm text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        İçeriğe geç
      </a>
      <SiteHeader
        links={GUEST_LINKS}
        actions={
          <>
            <Button asChild variant="ghost" className="max-sm:hidden">
              <Link to={paths.login}>Giriş yap</Link>
            </Button>
            <Button asChild size="sm" className="max-sm:hidden">
              <Link to={paths.register}>Müzeni oluştur</Link>
            </Button>
            <MobileMenu
              items={[...GUEST_LINKS, { label: 'Giriş yap', to: paths.login }]}
              primaryAction={{ label: 'Müzeni oluştur', to: paths.register }}
            />
          </>
        }
      />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter />
    </>
  )
}
