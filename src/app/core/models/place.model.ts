export interface Place {
  id: number;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  image: string;
  location: string;
  address: string;
  latitude: number;
  longitude: number;
  openingTime?: string;
  closingTime?: string;
  entryFee?: string;
  rating: number;
  bestTimeToVisit?: string;
  famousFor: string[];
  mapUrl: string;
}

export interface CategoryInfo {
  key: string;
  slug: string;
  label: string;
  icon: string;
  description: string;
}
