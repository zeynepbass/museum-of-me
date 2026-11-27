import { cn } from '@/lib/cn'
import { passwordStrength } from '../schemas'

const LABELS = ['girilmedi', 'zayıf', 'orta', 'iyi', 'güçlü'] as const

export function PasswordStrength({ password }: { password: string }) {
  const score = passwordStrength(password)
  return (
    <div className="-mt-2">
      <div aria-hidden="true" className="grid grid-cols-4 gap-1">
        {[1, 2, 3, 4].map((step) => (
          <span key={step} className={cn('h-[3px] rounded-sm', step <= score ? 'bg-success' : 'bg-stone')} />
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Şifre gücü: {LABELS[score]}
      </p>
    </div>
  )
}
