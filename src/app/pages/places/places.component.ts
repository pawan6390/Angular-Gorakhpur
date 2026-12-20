import { Component, computed, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PlacesService, SortOption } from '../../core/services/places.service';
import { Place, CategoryInfo } from '../../core/models/place.model';
import { PlaceCardComponent } from '../../shared/components/place-card/place-card.component';
import { SearchBarComponent } from '../../shared/components/search-bar/search-bar.component';

@Component({
  selector: 'app-places',
  standalone: true,
  imports: [PlaceCardComponent, SearchBarComponent, FormsModule],
  templateUrl: './places.component.html',
  styleUrl: './places.component.scss'
})
export class PlacesComponent {
  readonly categories: CategoryInfo[];

  readonly searchTerm = signal('');
  readonly selectedCategory = signal('all');
  readonly selectedRating = signal(0);
  readonly selectedSort = signal<SortOption>('recommended');

  readonly filteredPlaces = computed<Place[]>(() => {
    const searched = this.placesService.searchPlaces(this.searchTerm());
    return this.placesService.filterAndSort(searched, {
      category: this.selectedCategory(),
      minRating: this.selectedRating(),
      sort: this.selectedSort()
    });
  });

  constructor(private placesService: PlacesService, route: ActivatedRoute) {
    this.categories = this.placesService.getCategories();

    const queryTerm = route.snapshot.queryParamMap.get('q');
    if (queryTerm) {
      this.searchTerm.set(queryTerm);
    }
  }

  onSearch(term: string): void {
    this.searchTerm.set(term);
  }

  onCategoryChange(value: string): void {
    this.selectedCategory.set(value);
  }

  onRatingChange(value: string): void {
    this.selectedRating.set(Number(value));
  }

  onSortChange(value: string): void {
    this.selectedSort.set(value as SortOption);
  }

  resetFilters(): void {
    this.searchTerm.set('');
    this.selectedCategory.set('all');
    this.selectedRating.set(0);
    this.selectedSort.set('recommended');
  }
}
