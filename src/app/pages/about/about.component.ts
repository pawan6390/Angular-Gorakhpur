import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface TechItem {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  readonly technologies: TechItem[] = [
    { name: 'Angular', icon: 'bi-lightning-charge-fill' },
    { name: 'TypeScript', icon: 'bi-code-slash' },
    { name: 'HTML5', icon: 'bi-filetype-html' },
    { name: 'SCSS', icon: 'bi-palette-fill' },
    { name: 'Bootstrap 5', icon: 'bi-bootstrap-fill' },
    { name: 'Leaflet', icon: 'bi-map-fill' },
    { name: 'OpenStreetMap', icon: 'bi-globe-americas' }
  ];

  readonly highlights = [
    { icon: 'bi-building', label: 'Temples' },
    { icon: 'bi-bank2', label: 'Historical Places' },
    { icon: 'bi-tree', label: 'Parks' },
    { icon: 'bi-water', label: 'Lakes' },
    { icon: 'bi-bank', label: 'Museums' },
    { icon: 'bi-shop', label: 'Shopping' },
    { icon: 'bi-basket3', label: 'Markets' },
    { icon: 'bi-cup-hot', label: 'Local Experiences' }
  ];
}
