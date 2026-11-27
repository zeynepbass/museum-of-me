export type ID = string

export type ISODateString = string

export const WALL_COLORS = ['ivory', 'burgundy', 'verdigris', 'sage', 'ochre'] as const
export type WallColor = (typeof WALL_COLORS)[number]

export const MUSEUM_CATEGORIES = [
  'travel',
  'career',
  'art',
  'family',
  'sport',
  'education',
  'goals',
] as const
export type MuseumCategory = (typeof MUSEUM_CATEGORIES)[number]

export type SocialLink = {
  label: string
  url: string
  kind: 'instagram' | 'website' | 'link'
}

export type User = {
  id: ID
  username: string
  email: string
  fullName: string
  avatar: string | null
  bio: string
  location: string
  website: string
  socials: SocialLink[]
  createdAt: ISODateString
}

export type PublicUser = Omit<User, 'email'>

export type Milestone = {
  id: ID
  year: string
  title: string
  description: string
  isMajor: boolean
}

export type Achievement = {
  id: ID
  title: string
  year: string
}

export type GoalStatus = 'done' | 'inProgress' | 'dream'

export type Goal = {
  id: ID
  title: string
  status: GoalStatus
}

export type LearningStep = {
  id: ID
  title: string
  detail: string
}

export type Museum = {
  id: ID
  userId: ID
  slug: string
  title: string
  description: string
  welcome: string
  coverImage: string
  category: MuseumCategory
  isPublic: boolean
  isFeatured: boolean
  visitorCount: number
  likedBy: ID[]
  milestones: Milestone[]
  achievements: Achievement[]
  goals: Goal[]
  learning: LearningStep[]
  publishedAt: ISODateString | null
  createdAt: ISODateString
  updatedAt: ISODateString
}

export type Exhibition = {
  id: ID
  museumId: ID
  title: string
  description: string
  coverImage: string | null
  wallColor: WallColor
  position: number
  visitorCount: number
  createdAt: ISODateString
}

export type Memory = {
  id: ID
  exhibitionId: ID
  title: string
  description: string
  image: string
  imageAlt: string
  date: ISODateString
  location: string
  isFeatured: boolean
  position: number
  createdAt: ISODateString
}

export type GuestbookNote = {
  id: ID
  museumId: ID
  userId: ID
  message: string
  createdAt: ISODateString
}

export type ExhibitionWithMemories = Exhibition & {
  memories: Memory[]
}

export type MuseumSummary = Museum & {
  owner: PublicUser
  exhibitionCount: number
  memoryCount: number
}

export type MuseumDetail = MuseumSummary & {
  exhibitions: ExhibitionWithMemories[]
}

export type GuestbookEntry = GuestbookNote & {
  author: PublicUser
}
