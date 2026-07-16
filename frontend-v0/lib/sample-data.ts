import type {
  Attraction,
  Category,
  EventItem,
  Recommendation,
  UserProfile,
} from './types'

/**
 * Placeholder data used purely to populate the UI layouts.
 * Replace these with Axios calls to the existing backend, e.g.
 *   const { data } = await api.get<Attraction[]>('/attractions')
 */

export const categories: Category[] = [
  { id: 'beaches', label: 'Beaches', icon: 'palmtree', count: 128 },
  { id: 'nature', label: 'Nature & Parks', icon: 'mountain', count: 94 },
  { id: 'culture', label: 'Culture & History', icon: 'landmark', count: 76 },
  { id: 'food', label: 'Food & Drink', icon: 'utensils', count: 210 },
  { id: 'adventure', label: 'Adventure', icon: 'compass', count: 65 },
  { id: 'nightlife', label: 'Nightlife', icon: 'moon', count: 48 },
]

export const attractions: Attraction[] = [
  {
    id: 'a1',
    name: 'Emerald Coast Beach',
    location: 'Amalfi, Italy',
    category: 'Beaches',
    image: '/images/attraction-beach.png',
    rating: 4.9,
    reviews: 1284,
    price: 45,
    duration: '3 hours',
    description:
      'A pristine stretch of turquoise water and soft white sand, perfect for swimming, snorkeling, and unforgettable sunsets.',
    featured: true,
  },
  {
    id: 'a2',
    name: 'Ancient Sunrise Temple',
    location: 'Ubud, Bali',
    category: 'Culture & History',
    image: '/images/attraction-temple.png',
    rating: 4.8,
    reviews: 942,
    price: 30,
    duration: '2 hours',
    description:
      'Step into centuries of history at this ornate temple surrounded by lush tropical gardens and morning mist.',
    featured: true,
  },
  {
    id: 'a3',
    name: 'Old Town Evening Walk',
    location: 'Prague, Czechia',
    category: 'Culture & History',
    image: '/images/attraction-city.png',
    rating: 4.7,
    reviews: 2103,
    price: 25,
    duration: '2.5 hours',
    description:
      'Wander cobblestone streets lined with colorful facades and warm street lamps on this guided evening tour.',
  },
  {
    id: 'a4',
    name: 'Rainforest Waterfall Trek',
    location: 'Chiang Mai, Thailand',
    category: 'Adventure',
    image: '/images/attraction-waterfall.png',
    rating: 4.9,
    reviews: 768,
    price: 60,
    duration: 'Full day',
    description:
      'Hike through vibrant rainforest to a majestic cascading waterfall with a refreshing natural pool.',
    featured: true,
  },
  {
    id: 'a5',
    name: 'Golden Peaks Scenic Drive',
    location: 'Queenstown, NZ',
    category: 'Nature & Parks',
    image: '/images/hero-mountain.png',
    rating: 4.8,
    reviews: 654,
    price: 80,
    duration: 'Full day',
    description:
      'A breathtaking mountain route winding past valleys, lakes, and panoramic viewpoints at golden hour.',
  },
  {
    id: 'a6',
    name: 'Sunset Festival Grounds',
    location: 'Lisbon, Portugal',
    category: 'Nightlife',
    image: '/images/event-festival.png',
    rating: 4.6,
    reviews: 431,
    price: 35,
    duration: '4 hours',
    description:
      'Experience the electric atmosphere of the city with live music, food stalls, and dazzling lights.',
  },
]

export const events: EventItem[] = [
  {
    id: 'e1',
    title: 'Coastal Music Festival',
    location: 'Lisbon, Portugal',
    category: 'Music',
    image: '/images/event-festival.png',
    date: 'Aug 14, 2026',
    time: '6:00 PM',
    price: 49,
    description:
      'Three stages of live performances against a stunning seaside backdrop.',
  },
  {
    id: 'e2',
    title: 'Temple Lantern Ceremony',
    location: 'Ubud, Bali',
    category: 'Culture',
    image: '/images/attraction-temple.png',
    date: 'Sep 2, 2026',
    time: '7:30 PM',
    price: 20,
    description:
      'A magical evening ceremony releasing thousands of lanterns into the night sky.',
  },
  {
    id: 'e3',
    title: 'Old Town Food Market',
    location: 'Prague, Czechia',
    category: 'Food',
    image: '/images/attraction-city.png',
    date: 'Jul 28, 2026',
    time: '11:00 AM',
    price: 0,
    description:
      'Sample regional specialties from dozens of local vendors in the historic square.',
  },
  {
    id: 'e4',
    title: 'Waterfall Yoga Retreat',
    location: 'Chiang Mai, Thailand',
    category: 'Wellness',
    image: '/images/attraction-waterfall.png',
    date: 'Aug 30, 2026',
    time: '8:00 AM',
    price: 65,
    description:
      'Reconnect with nature during a guided morning yoga session by the falls.',
  },
]

export const recommendations: Recommendation[] = [
  {
    id: 'r1',
    name: 'Emerald Coast Beach',
    location: 'Amalfi, Italy',
    image: '/images/attraction-beach.png',
    matchScore: 96,
    category: 'Beaches',
    rating: 4.9,
    reason: 'Matches your love for coastal escapes and relaxed itineraries.',
  },
  {
    id: 'r2',
    name: 'Rainforest Waterfall Trek',
    location: 'Chiang Mai, Thailand',
    image: '/images/attraction-waterfall.png',
    matchScore: 91,
    category: 'Adventure',
    rating: 4.9,
    reason: 'Based on your interest in outdoor adventure and hiking.',
  },
  {
    id: 'r3',
    name: 'Ancient Sunrise Temple',
    location: 'Ubud, Bali',
    image: '/images/attraction-temple.png',
    matchScore: 88,
    category: 'Culture & History',
    rating: 4.8,
    reason: 'You frequently save cultural and historical destinations.',
  },
]

export const savedDestinations: Attraction[] = [
  attractions[0],
  attractions[3],
  attractions[1],
]

export const currentUser: UserProfile = {
  id: 'u1',
  name: 'Alex Rivera',
  email: 'alex.rivera@example.com',
  memberSince: 'March 2024',
  trips: 12,
  saved: 8,
  reviews: 24,
}
