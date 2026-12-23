export type TripStatus = 'pendiente' | 'planificada' | 'completada'

export interface PointOfInterest {
  name: string
  description: string
  location: string
  time: string
  image?: string
}

export interface HikingRoute {
  name: string
  distance: string
  duration: string
  elevation: string
  difficulty: string
  start: string
  verified: boolean
  sourceUrl?: string
  schematic?: string
}

export interface GastronomyOption {
  name: string
  url: string
}

export interface Destination {
  id: string
  month: number
  name: string
  country: 'Galicia' | 'Portugal'
  region: string
  description: string
  image: string
  coordinates: [number, number]
  distanceFromVigo: string
  estimatedDrivingTime: string
  bestTime: string
  duration: string
  difficulty: string
  itinerary: PointOfInterest[]
  pointsOfInterest: string[]
  hikingRoutes: HikingRoute[]
  gastronomyOptions?: GastronomyOption[]
}

export interface TripMemory {
  destinationId: string
  status: TripStatus
  visitDate: string
  notes: string
  rating: number
  favorites: string[]
  tasks: { id: string; text: string; done: boolean }[]
  photoIds: string[]
}
