import type { ReactNode } from 'react'
import { Alert } from '@/components/molecules/Alert'

export function DemoNotice({ children }: { children: ReactNode }) {
  return (
    <Alert tone="info" title="Demo sürümü" className="mt-6">
      {children}
    </Alert>
  )
}
