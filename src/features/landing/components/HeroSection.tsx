import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Frame, Placard } from '@/components/molecules/Artwork'
import { paths } from '@/app/router/paths'
import { heroArtworks } from '../content'

export function HeroSection() {
  return (
    <section className="pt-8 pb-16 sm:pt-16 sm:pb-24">
      <div className="shell grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h1
            lang="en"
            className="max-w-[12ch] text-[3rem] leading-[0.98] tracking-[-0.025em] sm:text-[clamp(3rem,6.4vw,5.5rem)] lg:max-w-[10ch]"
          >
            Your life deserves its own museum.
          </h1>
          <p className="mt-8 max-w-[34ch] font-display text-md leading-[1.45] text-ash sm:text-lg">
            MUSEUM OF ME, hayatındaki önemli anları, deneyimleri, öğrendiklerini ve dönüm noktalarını salon salon
            gezilebilen kişisel bir dijital müzeye dönüştürür.
          </p>
          <div className="mt-12 flex flex-wrap gap-3">
            <Button asChild size="lg" className="max-sm:flex-1">
              <Link to={paths.register}>Müzeni oluştur</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="max-sm:flex-1">
              <Link to={paths.explore}>Müzeleri keşfet</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-ash">Ücretsiz. Müzeni hazır olduğunda yayınlarsın.</p>
        </div>

        <figure
          className="relative m-0 h-[420px] bg-plaster after:absolute after:inset-x-0 after:bottom-0 after:h-16 after:bg-[linear-gradient(#cdbfa9,#b9aa93)] max-sm:bleed sm:h-[520px] sm:rounded-frame sm:after:rounded-b-frame lg:h-[600px]"
        >
          <figcaption className="sr-only">Örnek bir müze duvarı: üç asılı eser ve bir duvar etiketi</figcaption>
          <Frame
            src={heroArtworks.main.src}
            alt=""
            priority
            sizes="(min-width: 1025px) 400px, 60vw"
            className="absolute top-[8%] left-[6%] aspect-[4/3] w-[58%] sm:top-[13%] sm:left-[9%] sm:w-[46%]"
          />
          <Frame
            src={heroArtworks.portrait.src}
            alt=""
            variant="thin"
            sizes="(min-width: 1025px) 240px, 30vw"
            className="absolute top-[8%] left-[70%] aspect-[3/4] w-[24%] sm:top-[10%] sm:left-[61%] sm:w-[27%]"
          />
          <Frame
            src={heroArtworks.abstract.src}
            alt=""
            variant="dark"
            sizes="180px"
            className="absolute top-[56%] left-[61%] z-[1] hidden aspect-square w-[19%] sm:block"
          />
          <Placard
            title={heroArtworks.placard.title}
            meta={heroArtworks.placard.meta}
            note={heroArtworks.placard.note}
            className="absolute bottom-[84px] left-[6%] max-w-[74%] sm:top-[60%] sm:bottom-auto sm:left-[9%] sm:max-w-[270px]"
          />
        </figure>
      </div>
    </section>
  )
}
