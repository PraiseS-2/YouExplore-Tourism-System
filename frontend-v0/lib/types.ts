export type Attraction = {
  id: string
  name: string
  location: string
  category: string
  image: string
  rating: number
  reviews: number
  price: number
  duration: string
  description: string
  featured?: boolean
}

export type EventItem = {
  id: string
  title: string
  location: string
  category: string
  image: string
  date: string
  time: string
  price: number
  description: string
}

export type Recommendation = {
  id: string
  name: string
  location: string
  image: string
  matchScore: number
  category: string
  rating: number
  reason: string
}

export type Category = {
  id: string
  label: string
  icon: string
  count: number
}

export type UserProfile = {
  id: string
  name: string
  email: string
  avatar?: string
  memberSince: string
  trips: number
  saved: number
  reviews: number
}
