import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PlacesService } from '../../core/services/places.service';
import { Place, CategoryInfo } from '../../core/models/place.model';
import { PlaceCardComponent } from '../../shared/components/place-card/place-card.component';
import { CategoryCardComponent } from '../../shared/components/category-card/category-card.component';
import { SearchBarComponent } from '../../shared/components/search-bar/search-bar.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [PlaceCardComponent, CategoryCardComponent, SearchBarComponent, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  readonly categories: CategoryInfo[];
  readonly featuredPlaces: Place[];
  readonly searchTerm = signal('');

  readonly heroImage = 'assets/images/hero-gorakhpur.jpg';

  constructor(private placesService: PlacesService, private router: Router) {
    this.categories = this.placesService.getCategories();
    this.featuredPlaces = this.placesService.getFeaturedPlaces(8);
  }

  placeCountFor(slug: string): number {
    return this.placesService.getPlacesByCategory(slug).length;
  }

  onSearch(term: string): void {
    this.searchTerm.set(term);
  }

  onSearchSubmit(term: string): void {
    this.router.navigate(['/places'], { queryParams: { q: term } });
  }

  onHeroImageError(event: Event): void {
    const target = event.target as HTMLElement;
    target.classList.add('hero-fallback');
  }
}
