import type { ComponentType } from 'react'
import type { RouteObject } from 'react-router'
import { PublicLayout } from '@/app/layouts/PublicLayout'
import { RootLayout } from '@/app/layouts/RootLayout'
import { RouteErrorPage } from '@/app/pages/RouteErrorPage'
import { GuestOnly, RequireAuth } from '@/app/router/guards'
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
          { path: 'm/:slug', lazy: page(() => import('@/features/museum/pages/MuseumPage')) },
          { path: 'explore', lazy: page(() => import('@/features/explore/pages/ExplorePage')) },
          { path: 'u/:username', lazy: page(() => import('@/features/profile/pages/PublicProfilePage')) },
          {
            element: <RequireAuth />,
            children: [
              { path: 'my-museum', lazy: page(() => import('@/features/museum/pages/MyMuseumRedirect')) },
              { path: 'profile', lazy: page(() => import('@/features/profile/pages/ProfilePage')) },
            ],
          },
          { path: '*', lazy: page(() => import('@/app/pages/NotFoundPage')) },
        ],
      },
      {
        element: <GuestOnly />,
        children: [
          { path: 'login', lazy: page(() => import('@/features/auth/pages/LoginPage')) },
          { path: 'register', lazy: page(() => import('@/features/auth/pages/RegisterPage')) },
          { path: 'forgot-password', lazy: page(() => import('@/features/auth/pages/ForgotPasswordPage')) },
        ],
      },
      {
        element: <RequireAuth />,
        children: [
          { path: 'studio', lazy: page(() => import('@/features/studio/pages/StudioPage')) },
          { path: 'studio/new', lazy: page(() => import('@/features/studio/pages/CreateMuseumPage')) },
        ],
      },
      { path: 'm/:slug/rooms/:roomId', lazy: page(() => import('@/features/exhibition/pages/ExhibitionPage')) },
      { path: 'reset-password', lazy: page(() => import('@/features/auth/pages/ResetPasswordPage')) },
    ],
  },
]
