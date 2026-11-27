import { Compass, House, LayoutPanelLeft, User } from 'lucide-react'
import { NavLink } from 'react-router'
import { paths } from '@/app/router/paths'
import { cn } from '@/lib/cn'

const TABS = [
  { label: 'Ana sayfa', to: paths.home, icon: House },
  { label: 'Keşfet', to: paths.explore, icon: Compass },
  { label: 'Müzem', to: paths.myMuseum, icon: LayoutPanelLeft },
  { label: 'Profil', to: paths.profile, icon: User },
] as const

export function TabBar() {
  return (
    <nav
      aria-label="Uygulama menüsü"
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-stone bg-paper/97 px-2 pt-2 pb-[max(22px,env(safe-area-inset-bottom))] sm:hidden"
    >
      {TABS.map(({ label, to, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end
          className={({ isActive }) =>
            cn('grid justify-items-center gap-0.5 text-[11px]', isActive ? 'text-burgundy' : 'text-ash')
          }
        >
          <Icon className="size-5" aria-hidden="true" />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
