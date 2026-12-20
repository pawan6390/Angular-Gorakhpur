import { Component, computed, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PlacesService, SortOption } from '../../core/services/places.service';
import { Place, CategoryInfo } from '../../core/models/place.model';
import { PlaceCardComponent } from '../../shared/components/place-card/place-card.component';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [PlaceCardComponent, RouterLink],
  templateUrl: './category.component.html',
  styleUrl: './category.component.scss'
})
export class CategoryComponent {
  readonly category = signal<CategoryInfo | undefined>(undefined);
  readonly slug = signal<string>('');
  readonly selectedSort = signal<SortOption>('recommended');

  readonly places = computed<Place[]>(() => {
    const base = this.placesService.getPlacesByCategory(this.slug());
    return this.placesService.filterAndSort(base, { sort: this.selectedSort() });
  });

  constructor(private placesService: PlacesService, route: ActivatedRoute) {
    route.paramMap.subscribe((params) => {
      const slug = params.get('slug') ?? '';
      this.slug.set(slug);
      this.category.set(this.placesService.getCategoryBySlug(slug));
    });
  }

  onSortChange(value: string): void {
    this.selectedSort.set(value as SortOption);
  }
}
