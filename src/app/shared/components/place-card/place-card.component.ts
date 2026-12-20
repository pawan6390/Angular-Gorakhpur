import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Place } from '../../../core/models/place.model';

@Component({
  selector: 'app-place-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './place-card.component.html',
  styleUrl: './place-card.component.scss'
})
export class PlaceCardComponent {
  @Input({ required: true }) place!: Place;

  readonly fallbackImage = 'assets/images/placeholder.jpg';

  onImageError(event: Event): void {
    const target = event.target as HTMLImageElement;
    if (target.src.indexOf('placeholder.jpg') === -1) {
      target.src = this.fallbackImage;
    }
  }
}
