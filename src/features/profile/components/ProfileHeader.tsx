import { Globe, Link as LinkIcon } from 'lucide-react'
import type { ComponentType, ReactNode, SVGProps } from 'react'
import { InstagramIcon } from '@/components/atoms/InstagramIcon'
import { ResponsiveImage } from '@/components/atoms/ResponsiveImage'
import { StatList, type Stat } from '@/components/molecules/StatList'
import type { PublicUser, SocialLink } from '@/types/domain'

const SOCIAL_ICONS: Record<SocialLink['kind'], ComponentType<SVGProps<SVGSVGElement>>> = {
  instagram: InstagramIcon,
  website: Globe,
  link: LinkIcon,
}

type ProfileHeaderProps = {
  user: PublicUser
  stats: Stat[]
  actions?: ReactNode
}

export function ProfileHeader({ user, stats, actions }: ProfileHeaderProps) {
  return (
    <section className="bg-plaster py-8 sm:pt-16 sm:pb-12">
      <div className="shell grid items-start gap-6 sm:grid-cols-[180px_1fr] lg:grid-cols-[240px_1fr] lg:gap-16">
        <figure className="m-0 aspect-[4/5] w-[132px] rounded-frame bg-paper p-2.5 shadow-hang sm:w-auto">
          {user.avatar ? (
            <ResponsiveImage src={user.avatar} alt={`${user.fullName} adlı kullanıcının profil fotoğrafı`} priority className="size-full object-cover" />
          ) : (
            <>
              <span
                aria-hidden="true"
                className="flex size-full items-center justify-center bg-burgundy-tint font-display text-5xl text-burgundy"
              >
                {user.fullName.charAt(0).toLocaleUpperCase('tr-TR')}
              </span>
              <figcaption className="sr-only">{user.fullName} henüz profil fotoğrafı eklemedi</figcaption>
            </>
          )}
        </figure>
        <div>
          <h1 className="text-2xl sm:text-4xl">{user.fullName}</h1>
          <p className="mt-1 text-sm text-ash">
            @{user.username}
            {user.location ? ` · ${user.location}` : ''}
          </p>
          {user.bio ? <p className="mt-6 max-w-[52ch] font-display text-md sm:text-lg">{user.bio}</p> : null}
          {user.socials.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-6 text-sm">
              {user.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.kind]
                return (
                  <li key={social.url}>
                    <a href={social.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-ash hover:text-burgundy">
                      <Icon className="size-4" aria-hidden="true" />
                      {social.label}{' '}
                      <span className="sr-only">(yeni sekmede açılır)</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          ) : null}
          {actions ? <div className="mt-8 flex flex-wrap gap-2">{actions}</div> : null}
        </div>
        <StatList
          size="lg"
          stats={stats}
          className="grid grid-cols-2 gap-4 border-t border-stone pt-6 sm:col-span-full sm:flex sm:gap-12 lg:col-start-2"
        />
      </div>
    </section>
  )
}
