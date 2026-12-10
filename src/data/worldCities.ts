export interface WorldCityOption {
  id: string;
  city: string;
  country: string;
  timeZone: string;
  region: string;
}

export const WORLD_CITIES: WorldCityOption[] = [
  { id: 'new-delhi', city: 'New Delhi', country: 'India', timeZone: 'Asia/Kolkata', region: 'Asia' },
  { id: 'mumbai', city: 'Mumbai', country: 'India', timeZone: 'Asia/Kolkata', region: 'Asia' },
  { id: 'london', city: 'London', country: 'United Kingdom', timeZone: 'Europe/London', region: 'Europe' },
  { id: 'new-york', city: 'New York', country: 'United States', timeZone: 'America/New_York', region: 'Americas' },
  { id: 'los-angeles', city: 'Los Angeles', country: 'United States', timeZone: 'America/Los_Angeles', region: 'Americas' },
  { id: 'chicago', city: 'Chicago', country: 'United States', timeZone: 'America/Chicago', region: 'Americas' },
  { id: 'tokyo', city: 'Tokyo', country: 'Japan', timeZone: 'Asia/Tokyo', region: 'Asia' },
  { id: 'dubai', city: 'Dubai', country: 'UAE', timeZone: 'Asia/Dubai', region: 'Middle East' },
  { id: 'singapore', city: 'Singapore', country: 'Singapore', timeZone: 'Asia/Singapore', region: 'Asia' },
  { id: 'sydney', city: 'Sydney', country: 'Australia', timeZone: 'Australia/Sydney', region: 'Oceania' },
  { id: 'paris', city: 'Paris', country: 'France', timeZone: 'Europe/Paris', region: 'Europe' },
  { id: 'berlin', city: 'Berlin', country: 'Germany', timeZone: 'Europe/Berlin', region: 'Europe' },
  { id: 'toronto', city: 'Toronto', country: 'Canada', timeZone: 'America/Toronto', region: 'Americas' },
  { id: 'vancouver', city: 'Vancouver', country: 'Canada', timeZone: 'America/Vancouver', region: 'Americas' },
  { id: 'hong-kong', city: 'Hong Kong', country: 'China', timeZone: 'Asia/Hong_Kong', region: 'Asia' },
  { id: 'shanghai', city: 'Shanghai', country: 'China', timeZone: 'Asia/Shanghai', region: 'Asia' },
  { id: 'seoul', city: 'Seoul', country: 'South Korea', timeZone: 'Asia/Seoul', region: 'Asia' },
  { id: 'bangkok', city: 'Bangkok', country: 'Thailand', timeZone: 'Asia/Bangkok', region: 'Asia' },
  { id: 'jakarta', city: 'Jakarta', country: 'Indonesia', timeZone: 'Asia/Jakarta', region: 'Asia' },
  { id: 'riyadh', city: 'Riyadh', country: 'Saudi Arabia', timeZone: 'Asia/Riyadh', region: 'Middle East' },
  { id: 'doha', city: 'Doha', country: 'Qatar', timeZone: 'Asia/Qatar', region: 'Middle East' },
  { id: 'istanbul', city: 'Istanbul', country: 'Turkey', timeZone: 'Europe/Istanbul', region: 'Europe' },
  { id: 'zurich', city: 'Zurich', country: 'Switzerland', timeZone: 'Europe/Zurich', region: 'Europe' },
  { id: 'amsterdam', city: 'Amsterdam', country: 'Netherlands', timeZone: 'Europe/Amsterdam', region: 'Europe' },
  { id: 'madrid', city: 'Madrid', country: 'Spain', timeZone: 'Europe/Madrid', region: 'Europe' },
  { id: 'rome', city: 'Rome', country: 'Italy', timeZone: 'Europe/Rome', region: 'Europe' },
  { id: 'moscow', city: 'Moscow', country: 'Russia', timeZone: 'Europe/Moscow', region: 'Europe' },
  { id: 'cairo', city: 'Cairo', country: 'Egypt', timeZone: 'Africa/Cairo', region: 'Africa' },
  { id: 'johannesburg', city: 'Johannesburg', country: 'South Africa', timeZone: 'Africa/Johannesburg', region: 'Africa' },
  { id: 'nairobi', city: 'Nairobi', country: 'Kenya', timeZone: 'Africa/Nairobi', region: 'Africa' },
  { id: 'lagos', city: 'Lagos', country: 'Nigeria', timeZone: 'Africa/Lagos', region: 'Africa' },
  { id: 'sao-paulo', city: 'São Paulo', country: 'Brazil', timeZone: 'America/Sao_Paulo', region: 'Americas' },
  { id: 'mexico-city', city: 'Mexico City', country: 'Mexico', timeZone: 'America/Mexico_City', region: 'Americas' },
  { id: 'buenos-aires', city: 'Buenos Aires', country: 'Argentina', timeZone: 'America/Argentina/Buenos_Aires', region: 'Americas' },
  { id: 'auckland', city: 'Auckland', country: 'New Zealand', timeZone: 'Pacific/Auckland', region: 'Oceania' },
  { id: 'melbourne', city: 'Melbourne', country: 'Australia', timeZone: 'Australia/Melbourne', region: 'Oceania' },
  { id: 'kathmandu', city: 'Kathmandu', country: 'Nepal', timeZone: 'Asia/Kathmandu', region: 'Asia' },
  { id: 'dhaka', city: 'Dhaka', country: 'Bangladesh', timeZone: 'Asia/Dhaka', region: 'Asia' },
  { id: 'karachi', city: 'Karachi', country: 'Pakistan', timeZone: 'Asia/Karachi', region: 'Asia' },
  { id: 'kuala-lumpur', city: 'Kuala Lumpur', country: 'Malaysia', timeZone: 'Asia/Kuala_Lumpur', region: 'Asia' },
  { id: 'manila', city: 'Manila', country: 'Philippines', timeZone: 'Asia/Manila', region: 'Asia' },
  { id: 'honolulu', city: 'Honolulu', country: 'United States', timeZone: 'Pacific/Honolulu', region: 'Oceania' },
];

export const DEFAULT_WORLD_CITY_IDS = ['new-delhi', 'london', 'new-york', 'tokyo', 'dubai'];
