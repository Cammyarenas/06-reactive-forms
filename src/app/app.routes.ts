import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: 'reactive',
    // por que se hace esto?
    loadChildren: () => import('./reactive/reactive.routes').then(m=> m.reactiveRoutes),
  },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.routes'),
  },
  {
    path: 'country',
    loadChildren: () => import('./country/country.routes').then(m=> m.countryRoutes),
  },
  {
    path: '**',
    redirectTo: 'basic',
  },
];
