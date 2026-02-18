export type UserRole = 'user' | 'admin' | 'guest'

export type PostStatus = 'pending' | 'approved' | 'rejected'

export type ReactionType = 'support' | 'anger' | 'sad' | 'fear' | 'solidarity'

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  color: string
  icon: string
}

export interface Party {
  id: string
  name: string
  color: string
}

export interface Seat {
  id: number
  seatNumber: number
  name: string
  division: string
  district: string
}

export interface User {
  id: string
  name: string
  email: string
  joinDate: string
  totalPosts: number
  status: 'active' | 'banned'
  role: UserRole
  avatar?: string
}

export interface PostSource {
  id: string
  url: string
}

export interface ReactionCounts {
  support: number
  anger: number
  sad: number
  fear: number
  solidarity: number
}

export interface Comment {
  id: string
  postId: string
  parentId?: string
  author: string
  avatar?: string
  content: string
  createdAt: string
  anonymous?: boolean
}

export interface Post {
  id: string
  title: string
  description: string
  shortDescription: string
  categoryId: string
  seatId: number
  division: string
  district: string
  exactLocation?: string
  partyId?: string
  involvedName?: string
  image?: string
  votes: number
  commentsCount: number
  reactions: ReactionCounts
  status: PostStatus
  isVerified: boolean
  anonymous: boolean
  authorName: string
  createdAt: string
  sources: PostSource[]
  rejectionReason?: string
}

export interface DivisionWithDistricts {
  division: string
  districts: string[]
}

export interface DashboardStat {
  label: string
  value: number
  icon: string
  trend?: string
}

export interface SubmissionDraft {
  title: string
  description: string
  categoryId: string
  image?: string
  division: string
  district: string
  seatId?: number
  exactLocation: string
  partyId: string
  involvedName: string
  publishName: boolean
  guestName: string
  guestContact: string
}
