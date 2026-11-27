import { Link } from 'react-router'
import { Wordmark } from '@/components/atoms/Wordmark'
import { paths } from '@/app/router/paths'
import { EXAMPLE_MUSEUM_SLUG, REPOSITORY_URL } from '@/lib/constants'

const CURRENT_YEAR = new Date().getFullYear()

type FooterLink = { label: string; to: string; external?: boolean }

const COLUMNS: Array<{ title: string; links: FooterLink[] }> = [
  {
    title: 'Platform',
    links: [
      { label: 'Müzeleri keşfet', to: paths.explore },
      { label: 'Müze editörü', to: paths.studio },
      { label: 'Nasıl çalışır', to: '/#nasil' },
    ],
  },
  {
    title: 'Hesap',
    links: [
      { label: 'Giriş yap', to: paths.login },
      { label: 'Kayıt ol', to: paths.register },
      { label: 'Profil', to: paths.profile },
    ],
  },
  {
    title: 'Hakkında',
    links: [
      { label: 'Örnek müze', to: paths.museum(EXAMPLE_MUSEUM_SLUG) },
      { label: 'Kaynak kodu', to: REPOSITORY_URL, external: true },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-charcoal pt-24 pb-8 text-[#cfc8bd]">
      <div className="shell">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Wordmark tone="inverse" className="text-[2rem]" />
            <p className="mt-4 max-w-[32ch] text-sm">
              Hayatının önemli anlarını, ziyaret edilebilir bir müzeye dönüştür.
            </p>
          </div>
          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="mb-4 font-ui text-sm font-medium text-paper">{column.title}</h2>
              <ul className="grid gap-2.5 text-sm">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a href={link.to} target="_blank" rel="noreferrer" className="hover:text-paper">
                        {link.label}
                      </a>
                    ) : (
                      <Link to={link.to} className="hover:text-paper">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-[#3c3734] pt-6 text-xs text-[#9b948a] sm:flex-row sm:justify-between">
          <span>© {CURRENT_YEAR} Museum of Me</span>
          <span lang="en">Your life. Your story. Your museum.</span>
        </div>
      </div>
    </footer>
  )
}
