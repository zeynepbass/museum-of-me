import { Menu } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'

export type NavItem = {
  label: string
  to: string
}

type MobileMenuProps = {
  items: NavItem[]
  primaryAction: NavItem
}

export function MobileMenu({ items, primaryAction }: MobileMenuProps) {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Menüyü aç" className="lg:hidden">
          <Menu className="size-5" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="top" className="gap-0 px-5 pt-5 pb-8">
        <SheetTitle className="flex h-10 items-center font-display text-[1.1rem]">
          Museum <i className="mx-1.5 text-burgundy">of</i> Me
        </SheetTitle>
        <SheetDescription className="sr-only">Site menüsü</SheetDescription>
        <nav aria-label="Mobil menü" className="mt-8 mb-12 grid">
          {items.map((item) => (
            <SheetClose asChild key={item.to}>
              <Link to={item.to} className="border-b border-plaster py-3 font-display text-2xl">
                {item.label}
              </Link>
            </SheetClose>
          ))}
        </nav>
        <SheetClose asChild>
          <Button asChild size="lg" className="w-full">
            <Link to={primaryAction.to}>{primaryAction.label}</Link>
          </Button>
        </SheetClose>
      </SheetContent>
    </Sheet>
  )
}
