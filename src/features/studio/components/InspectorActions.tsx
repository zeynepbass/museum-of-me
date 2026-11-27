import type { ReactNode } from 'react'
import { Spinner } from '@/components/atoms/Spinner'
import { Button } from '@/components/ui/button'
import { EDITOR_FORM_ID } from '../types'

type InspectorActionsProps = {
  submitLabel: string
  pendingLabel: string
  isPending: boolean
  danger?: ReactNode
}

export function InspectorActions({ submitLabel, pendingLabel, isPending, danger }: InspectorActionsProps) {
  return (
    <div className="mt-4 flex items-center justify-between gap-3 border-t border-plaster pt-4">
      <div>{danger}</div>
      <Button type="submit" form={EDITOR_FORM_ID} size="sm" disabled={isPending}>
        {isPending ? <Spinner /> : null}
        {isPending ? pendingLabel : submitLabel}
      </Button>
    </div>
  )
}
