import type { SocialLink, User } from '@/types/domain'
import type { ProfileValues } from './schemas'

export function instagramHandle(user: Pick<User, 'socials'>): string {
  return user.socials.find((link) => link.kind === 'instagram')?.label ?? ''
}

export function buildSocials(current: SocialLink[], values: Pick<ProfileValues, 'instagram' | 'website'>): SocialLink[] {
  const handle = values.instagram.replace(/^@/, '')
  const others = current.filter((link) => link.kind === 'link')
  const website = values.website
    ? [{ kind: 'website' as const, label: values.website.replace(/^https?:\/\//, '').replace(/\/$/, ''), url: values.website }]
    : []
  const instagram = handle ? [{ kind: 'instagram' as const, label: handle, url: `https://instagram.com/${handle}` }] : []
  return [...instagram, ...website, ...others]
}
