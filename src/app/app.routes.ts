import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Gorakhpur Explorer | Discover the Spiritual & Cultural Heart of Eastern UP'
  },
  {
    path: 'places',
    loadComponent: () =>
      import('./pages/places/places.component').then((m) => m.PlacesComponent),
    title: 'Explore Places | Gorakhpur Explorer'
  },
  {
    path: 'places/:id',
    loadComponent: () =>
      import('./pages/place-details/place-details.component').then(
        (m) => m.PlaceDetailsComponent
      ),
    title: 'Place Details | Gorakhpur Explorer'
  },
  {
    path: 'categories/:slug',
    loadComponent: () =>
      import('./pages/category/category.component').then((m) => m.CategoryComponent),
    title: 'Category | Gorakhpur Explorer'
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about.component').then((m) => m.AboutComponent),
    title: 'About | Gorakhpur Explorer'
  },
  {
    path: '404',
    loadComponent: () =>
      import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
    title: 'Page Not Found | Gorakhpur Explorer'
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
    title: 'Page Not Found | Gorakhpur Explorer'
  }
];
