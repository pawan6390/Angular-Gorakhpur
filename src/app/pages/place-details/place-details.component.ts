import { Component, computed, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PlacesService } from '../../core/services/places.service';
import { Place } from '../../core/models/place.model';
import { MapComponent } from '../../shared/components/map/map.component';
import { PlaceCardComponent } from '../../shared/components/place-card/place-card.component';

@Component({
  selector: 'app-place-details',
  standalone: true,
  imports: [RouterLink, MapComponent, PlaceCardComponent],
  templateUrl: './place-details.component.html',
  styleUrl: './place-details.component.scss'
})
export class PlaceDetailsComponent {
  readonly place = signal<Place | undefined>(undefined);
  readonly relatedPlaces = signal<Place[]>([]);

  readonly fallbackImage = 'assets/images/placeholder.jpg';

  constructor(private placesService: PlacesService, route: ActivatedRoute) {
    route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));
      const found = this.placesService.getPlaceById(id);
      this.place.set(found);

      if (found) {
        const related = this.placesService
          .getPlacesByCategory(found.category)
          .filter((p) => p.id !== found.id)
          .slice(0, 4);
        this.relatedPlaces.set(related);
      } else {
        this.relatedPlaces.set([]);
      }
    });
  }

  onImageError(event: Event): void {
    const target = event.target as HTMLImageElement;
    if (target.src.indexOf('placeholder.jpg') === -1) {
      target.src = this.fallbackImage;
    }
  }

  getDirectionsUrl(place: Place): string {
    return `https://www.google.com/maps/dir/?api=1&destination=${place.latitude},${place.longitude}`;
  }
}
