import type { ComponentType } from 'react'
import type { RouteObject } from 'react-router'
import { PublicLayout } from '@/app/layouts/PublicLayout'
import { RootLayout } from '@/app/layouts/RootLayout'
import { RouteErrorPage } from '@/app/pages/RouteErrorPage'
import { PageLoader } from '@/components/templates/PageLoader'

type PageModule = { default: ComponentType }

const page = (load: () => Promise<PageModule>) => async () => ({ Component: (await load()).default })

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    hydrateFallbackElement: <PageLoader />,
    children: [
      {
        element: <PublicLayout />,
        children: [
          { index: true, lazy: page(() => import('@/features/landing/pages/LandingPage')) },
          { path: '*', lazy: page(() => import('@/app/pages/NotFoundPage')) },
        ],
      },
    ],
  },
]
