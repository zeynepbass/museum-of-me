import { RoomNumeral } from '@/components/atoms/RoomNumeral'
import { SectionHead } from '@/components/molecules/SectionHead'
import { steps } from '../content'

export function HowItWorksSection() {
  return (
    <section id="nasil" aria-labelledby="how-title" className="scroll-mt-20 bg-plaster py-16 sm:py-24">
      <div className="shell">
        <SectionHead id="how-title" title="Üç adımda müzen hazır" aside="Bir anıyla başla. Müzen sen ekledikçe büyür." />
        <ol className="grid gap-8 sm:grid-cols-3 sm:gap-12">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t border-taupe pt-6">
              <RoomNumeral position={index + 1} prefix="Salon" />
              <h3 className="my-3 text-xl">{step.title}</h3>
              <p className="max-w-[34ch] text-ash">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
