import { Frame } from '@/components/molecules/Artwork'
import { featureImage, features } from '../content'

export function FeaturesSection() {
  return (
    <section aria-labelledby="features-title" className="py-16 sm:py-24">
      <div className="shell grid items-start gap-12 lg:grid-cols-[5fr_7fr] lg:gap-24">
        <div>
          <h2 id="features-title" className="text-2xl sm:text-3xl lg:mb-12 lg:max-w-[12ch]">
            Bir galeri gibi düşünülmüş araçlar
          </h2>
          <Frame
            src={featureImage.src}
            alt={featureImage.alt}
            variant="thin"
            sizes="460px"
            className="hidden aspect-[4/3] lg:block"
          />
        </div>
        <ul className="grid gap-8 sm:grid-cols-2 sm:gap-12">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="grid grid-cols-[24px_1fr] gap-4">
              <Icon className="mt-1 size-5 text-burgundy" aria-hidden="true" />
              <div>
                <h3 className="mb-1.5 text-lg">{title}</h3>
                <p className="text-sm text-ash">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
