import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router'
import { Wordmark } from '@/components/atoms/Wordmark'
import { useScrolled } from '@/hooks/useScrolled'
import { cn } from '@/lib/cn'
import type { NavItem } from './MobileMenu'

type SiteHeaderProps = {
  links: NavItem[]
  actions: ReactNode
}

export function SiteHeader({ links, actions }: SiteHeaderProps) {
  const scrolled = useScrolled()

  return (
    <header
      className={cn(
        'sticky top-0 z-20 border-b bg-ivory/92 backdrop-blur-[6px] transition-colors duration-(--duration-quick)',
        scrolled ? 'border-stone' : 'border-transparent',
      )}
    >
      <div className="shell flex h-[60px] items-center gap-8 sm:h-[72px]">
        <Wordmark />
        <nav aria-label="Ana menü" className="ml-6 hidden gap-8 text-sm lg:flex">
          {links.map((link) =>
            link.to.includes('#') ? (
              <Link key={link.to} to={link.to} className="border-b border-transparent py-1.5 text-ash transition-colors hover:text-charcoal">
                {link.label}
              </Link>
            ) : (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={({ isActive }) =>
                cn(
                  'border-b py-1.5 transition-colors',
                  isActive ? 'border-charcoal text-charcoal' : 'border-transparent text-ash hover:text-charcoal',
                )
              }
            >
              {link.label}
            </NavLink>
            ),
          )}
        </nav>
        <div className="ml-auto flex items-center gap-4">{actions}</div>
      </div>
    </header>
  )
}
