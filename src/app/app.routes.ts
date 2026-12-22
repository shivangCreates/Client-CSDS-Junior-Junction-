import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./pages/home/home').then((page) => page.HomePage),
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((page) => page.AboutPage),
  },
  {
    path: 'programs',
    loadComponent: () => import('./pages/programs/programs').then((page) => page.ProgramsPage),
  },
  {
    path: 'why-us',
    redirectTo: 'facilities',
    pathMatch: 'full',
  },
  {
    path: 'facilities',
    loadComponent: () => import('./pages/facilities/facilities').then((page) => page.FacilitiesPage),
  },
  {
    path: 'gallery',
    loadComponent: () => import('./pages/gallery/gallery').then((page) => page.GalleryPage),
  },
  {
    path: 'events',
    loadComponent: () => import('./pages/events/events').then((page) => page.EventsPage),
  },
  {
    path: 'admissions',
    loadComponent: () => import('./pages/admissions/admissions').then((page) => page.AdmissionsPage),
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((page) => page.ContactPage),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then((page) => page.NotFoundPage),
  },
];
