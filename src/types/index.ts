export interface City {
  id: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  timezone: string;
  population: number;
  created_at: string;
}

export interface Moment {
  id: string;
  user_id: string;
  city_id: string;
  content: string;
  image_url?: string;
  lat?: number;
  lng?: number;
  likes: number;
  created_at: string;
  profiles?: Profile;
  cities?: City;
}

export interface Profile {
  id: string;
  username: string;
  avatar_url?: string;
  created_at: string;
}

export interface CityStats {
  id: string;
  city_id: string;
  active_users: number;
  busyness_score: number;
  trending_area: string;
  recorded_at: string;
}

export interface WeatherData {
  temp: number;
  feels_like: number;
  humidity: number;
  description: string;
  icon: string;
  wind_speed: number;
}

export interface CityWithStats extends City {
  stats?: CityStats;
  weather?: WeatherData;
  moments_count?: number;
}

export interface ItineraryStop {
  time: string;
  place: string;
  description: string;
  tip: string;
}

export interface SearchResult {
  cities: City[];
  total: number;
}

export interface DashboardStats {
  totalCities: number;
  totalUsers: number;
  activeNow: number;
  totalMoments: number;
}

export interface ActivityData {
  time: string;
  users: number;
}

export interface RegionData {
  name: string;
  value: number;
  color: string;
}