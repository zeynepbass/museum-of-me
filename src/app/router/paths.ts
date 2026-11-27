export const paths = {
  home: '/',
  explore: '/explore',
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  studio: '/studio',
  studioNew: '/studio/new',
  profile: '/profile',
  museum: (slug: string) => `/m/${slug}`,
  exhibition: (slug: string, exhibitionId: string) => `/m/${slug}/rooms/${exhibitionId}`,
  publicProfile: (username: string) => `/u/${username}`,
} as const
