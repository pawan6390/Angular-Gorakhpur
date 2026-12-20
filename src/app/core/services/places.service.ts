import { Injectable, signal } from '@angular/core';
import { Place, CategoryInfo } from '../models/place.model';
import { PLACES } from './places.data';
import { CATEGORIES } from './categories.data';

export type SortOption = 'recommended' | 'rating-desc' | 'name-asc' | 'name-desc';

@Injectable({
  providedIn: 'root'
})
export class PlacesService {
  /** Signal holding all static places (read-only source of truth). */
  private readonly placesSignal = signal<Place[]>(PLACES);

  /** Signal holding all category definitions. */
  private readonly categoriesSignal = signal<CategoryInfo[]>(CATEGORIES);

  getAllPlaces(): Place[] {
    return this.placesSignal();
  }

  getCategories(): CategoryInfo[] {
    return this.categoriesSignal();
  }

  getCategoryBySlug(slug: string): CategoryInfo | undefined {
    return this.categoriesSignal().find((c) => c.slug === slug);
  }

  getPlaceById(id: number): Place | undefined {
    return this.placesSignal().find((p) => p.id === id);
  }

  getPlacesByCategory(slug: string): Place[] {
    return this.placesSignal().filter((p) => p.category === slug);
  }

  getFeaturedPlaces(limit = 8): Place[] {
    return [...this.placesSignal()]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit);
  }

  /**
   * Frontend search across name, category, location and description.
   */
  searchPlaces(term: string): Place[] {
    const query = term.trim().toLowerCase();
    if (!query) {
      return this.placesSignal();
    }
    return this.placesSignal().filter((p) => {
      return (
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.location.toLowerCase().includes(query) ||
        p.shortDescription.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    });
  }

  /**
   * Combined search + category + minimum rating filter, followed by sorting.
   * All logic runs entirely on the frontend using in-memory static data.
   */
  filterAndSort(
    places: Place[],
    options: { category?: string; minRating?: number; sort?: SortOption }
  ): Place[] {
    let result = [...places];

    if (options.category && options.category !== 'all') {
      result = result.filter((p) => p.category === options.category);
    }

    if (options.minRating) {
      result = result.filter((p) => p.rating >= options.minRating!);
    }

    switch (options.sort) {
      case 'rating-desc':
        result = result.sort((a, b) => b.rating - a.rating);
        break;
      case 'name-asc':
        result = result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        result = result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'recommended':
      default:
        result = result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }
}
