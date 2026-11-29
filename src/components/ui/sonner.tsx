import { CircleAlert, CircleCheck } from 'lucide-react'
import { Toaster as Sonner, type ToasterProps } from 'sonner'

export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      position="bottom-right"
      containerAriaLabel="Bildirimler"
      icons={{
        success: <CircleCheck className="size-5 text-[#9fc7a9]" aria-hidden="true" />,
        error: <CircleAlert className="size-5 text-[#f0a39b]" aria-hidden="true" />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            'flex w-[min(380px,calc(100vw-2rem))] items-start gap-3 rounded-panel bg-charcoal px-4 py-3.5 font-ui text-sm text-paper shadow-float',
          icon: 'mt-px',
          title: 'font-medium',
          description: 'mt-0.5 text-xs text-[#bcb5ab]',
        },
      }}
      {...props}
    />
  )
}
