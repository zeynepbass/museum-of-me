import { Check, LoaderCircle, Star } from 'lucide-react'
import { SectionHead } from '@/components/molecules/SectionHead'
import { cn } from '@/lib/cn'
import type { GoalStatus, MuseumDetail } from '@/types/domain'
import { toRoman } from '@/utils/roman'

const GOAL_STATES: Record<GoalStatus, { label: string; icon: typeof Check; className: string }> = {
  done: { label: 'Gerçekleşti', icon: Check, className: 'text-success' },
  inProgress: { label: 'Yolda', icon: LoaderCircle, className: 'text-brass-ink' },
  dream: { label: 'Hayal', icon: Star, className: 'text-burgundy' },
}

export function MilestoneTimeline({ museum }: { museum: MuseumDetail }) {
  if (museum.milestones.length === 0) return null

  return (
    <section aria-labelledby="milestones-title" className="bg-plaster py-16 sm:py-24">
      <div className="shell">
        <SectionHead id="milestones-title" title="Dönüm noktaları" aside="Hayatın yönünü değiştiren anlar, sırasıyla." />
        <section
          aria-label="Dönüm noktaları zaman çizgisi, yatay kaydırılabilir"
          tabIndex={0}
          className="overflow-x-auto pb-4 max-sm:-mr-5 lg:overflow-visible lg:pb-0"
        >
        <ol className="relative grid auto-cols-[200px] grid-flow-col before:absolute before:top-[46px] before:right-0 before:left-0 before:h-px before:bg-taupe sm:auto-cols-[220px] lg:auto-cols-fr">
          {museum.milestones.map((milestone) => (
            <li key={milestone.id} className="relative pr-6">
              <time className="block h-10 font-display text-xl">{milestone.year}</time>
              <span
                aria-hidden="true"
                className={cn(
                  'absolute left-0 rounded-full border-2',
                  milestone.isMajor ? 'top-[39px] size-[15px] border-burgundy bg-burgundy' : 'top-[41px] size-[11px] border-charcoal bg-ivory',
                )}
              />
              <h3 className="mt-8 mb-1.5 text-lg">
                {milestone.title}
                {milestone.isMajor ? <span className="sr-only"> (önemli an)</span> : null}
              </h3>
              <p className="text-sm text-ash">{milestone.description}</p>
            </li>
          ))}
        </ol>
        </section>
      </div>
    </section>
  )
}

export function MuseumLedger({ museum }: { museum: MuseumDetail }) {
  const columns = [museum.achievements.length, museum.goals.length, museum.learning.length]
  if (columns.every((count) => count === 0)) return null

  return (
    <section aria-label="Başarılar, hedefler ve öğrenme yolculuğu" className="py-16 sm:py-24">
      <div className="shell grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
        {museum.achievements.length > 0 ? (
          <div>
            <h2 className="mb-6 text-2xl">Başarılar</h2>
            <ul>
              {museum.achievements.map((achievement) => (
                <li key={achievement.id} className="flex justify-between gap-4 border-b border-stone py-4 text-sm">
                  <span>{achievement.title}</span>
                  <time className="font-display text-md text-ash">{achievement.year}</time>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {museum.goals.length > 0 ? (
          <div>
            <h2 className="mb-6 text-2xl">Hedefler ve hayaller</h2>
            <ul>
              {museum.goals.map((goal) => {
                const state = GOAL_STATES[goal.status]
                const Icon = state.icon
                return (
                  <li key={goal.id} className="border-b border-stone py-4">
                    <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium', state.className)}>
                      <Icon className="size-4" aria-hidden="true" />
                      {state.label}
                    </span>
                    <b className="mt-1.5 block font-display text-md font-normal">{goal.title}</b>
                  </li>
                )
              })}
            </ul>
          </div>
        ) : null}
        {museum.learning.length > 0 ? (
          <div className="sm:max-lg:col-span-2">
            <h2 className="mb-6 text-2xl">Öğrenme yolculuğu</h2>
            <ol>
              {museum.learning.map((step, index) => (
                <li key={step.id} className="relative border-b border-stone py-4 pl-10">
                  <span aria-hidden="true" className="absolute top-4 left-0 font-display text-burgundy italic">
                    {toRoman(index + 1)}
                  </span>
                  <b className="block text-sm font-medium">{step.title}</b>
                  <small className="text-xs text-ash">{step.detail}</small>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </div>
    </section>
  )
}
