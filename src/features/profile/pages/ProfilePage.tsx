import { LogOut, Settings } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { StateCard, EmptyWall } from '@/components/molecules/StateCard'
import { PageLoader } from '@/components/templates/PageLoader'
import { Button } from '@/components/ui/button'
import { paths } from '@/app/router/paths'
import { useCurrentUser, useLogout } from '@/features/auth/api/authQueries'
import { useOwnedMuseum } from '@/features/museum/api/museumQueries'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { formatMonthYear, formatNumber } from '@/utils/format'
import { ProfileForm } from '../components/ProfileForm'
import { ProfileHeader } from '../components/ProfileHeader'
import { ProfileMuseum, ProfileRooms } from '../components/ProfileMuseum'

export default function ProfilePage() {
  useDocumentTitle('Profilim')
  const navigate = useNavigate()
  const logout = useLogout()
  const { user } = useCurrentUser()
  const museum = useOwnedMuseum(user?.id ?? null)

  if (!user || museum.isPending) return <PageLoader />

  const owned = museum.data
  const handleLogout = () => {
    logout()
    navigate(paths.home)
    toast.success('Çıkış yapıldı.', { description: 'Müzen seni bekliyor olacak.' })
  }

  return (
    <>
      <ProfileHeader
        user={user}
        stats={[
          { label: 'Müze', value: owned ? '1' : '0' },
          { label: owned?.isPublic ? 'Yayındaki salon' : 'Salon', value: String(owned?.exhibitionCount ?? 0) },
          { label: 'Ziyaretçi', value: formatNumber(owned?.visitorCount ?? 0) },
          { label: 'Katıldı', value: formatMonthYear(user.createdAt) },
        ]}
        actions={
          <>
            <Button asChild variant="outline" size="sm">
              <a href="#profili-duzenle">
                <Settings aria-hidden="true" />
                Profili düzenle
              </a>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link to={paths.publicProfile(user.username)}>Ziyaretçi görünümü</Link>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut aria-hidden="true" />
              Çıkış yap
            </Button>
          </>
        }
      />

      {owned ? (
        <>
          <ProfileMuseum title="Müzem" museum={owned} />
          <ProfileRooms
            title={owned.isPublic ? 'Yayındaki sergiler' : 'Salonlar'}
            slug={owned.slug}
            rooms={owned.exhibitions}
            action={
              <Link to={paths.studio} className="border-b border-stone pb-0.5 text-sm text-ash hover:text-charcoal">
                Salonları düzenle
              </Link>
            }
          />
        </>
      ) : (
        <section className="shell py-16">
          <StateCard
            visual={<EmptyWall />}
            title="Henüz bir müzen yok"
            description="Müzene bir ad ver, kapak görselini seç ve ilk salonunu aç."
            actions={
              <Button asChild size="sm">
                <Link to={paths.studioNew}>Müzeni oluştur</Link>
              </Button>
            }
          />
        </section>
      )}

      <section id="profili-duzenle" aria-labelledby="profile-edit-title" className="scroll-mt-24 pb-16 sm:pb-24">
        <div className="shell grid gap-5 border-t border-stone pt-12 lg:grid-cols-[4fr_8fr] lg:gap-16">
          <div>
            <h2 id="profile-edit-title" className="mb-2 text-2xl sm:text-3xl">
              Profili düzenle
            </h2>
            <p className="text-ash">Bu bilgiler müzende ve profilinde görünür.</p>
          </div>
          <ProfileForm key={user.username + user.fullName} user={user} />
        </div>
      </section>
    </>
  )
}
