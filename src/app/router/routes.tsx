import type { RouteObject } from 'react-router'
import { RootLayout } from '@/app/layouts/RootLayout'

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    children: [],
  },
]
