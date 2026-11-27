import { CircleAlert } from 'lucide-react'
import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

type ControlProps = {
  id?: string
  'aria-invalid'?: boolean
  'aria-describedby'?: string
}

type FormFieldProps = {
  label: ReactNode
  hint?: ReactNode
  error?: string
  labelAction?: ReactNode
  className?: string
  children: ReactElement<ControlProps>
}

export function FormField({ label, hint, error, labelAction, className, children }: FormFieldProps) {
  const generatedId = useId()
  const controlId = (isValidElement(children) && children.props.id) || generatedId
  const hintId = hint ? `${controlId}-hint` : undefined
  const errorId = error ? `${controlId}-error` : undefined
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined

  return (
    <div className={cn('grid gap-1.5', className)}>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={controlId} className="text-sm font-medium">
          {label}
        </label>
        {labelAction}
      </div>
      {cloneElement(children, {
        id: controlId,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy,
      })}
      {error ? (
        <span id={errorId} className="flex items-center gap-1.5 text-xs text-danger">
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </span>
      ) : null}
      {hint ? (
        <span id={hintId} className="text-xs text-ash">
          {hint}
        </span>
      ) : null}
    </div>
  )
}
