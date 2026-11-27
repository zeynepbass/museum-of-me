import { LogOut, PenLine, User as UserIcon, Landmark } from 'lucide-react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { Avatar } from '@/components/atoms/Avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { paths } from '@/app/router/paths'
import { useLogout } from '@/features/auth/api/authQueries'
import type { User } from '@/types/domain'

export function UserMenu({ user }: { user: User }) {
  const navigate = useNavigate()
  const logout = useLogout()

  const handleLogout = () => {
    logout()
    navigate(paths.home)
    toast.success('Çıkış yapıldı.', { description: 'Müzen seni bekliyor olacak.' })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-full" aria-label={`Hesap menüsü: ${user.fullName}`}>
        <Avatar src={user.avatar} name={user.fullName} decorative />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <div className="px-2.5 pt-1.5 pb-2">
          <p className="font-medium">{user.fullName}</p>
          <p className="text-xs text-ash">@{user.username}</p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => navigate(paths.profile)}>
          <UserIcon aria-hidden="true" />
          Profilim
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => navigate(paths.myMuseum)}>
          <Landmark aria-hidden="true" />
          Müzem
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => navigate(paths.studio)}>
          <PenLine aria-hidden="true" />
          Müzeyi düzenle
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onSelect={handleLogout}>
          <LogOut aria-hidden="true" />
          Çıkış yap
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
