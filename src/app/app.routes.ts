import { Routes } from '@angular/router';

/* ========================================
   EVENTOPIA - APPLICATION ROUTES
   Lazy loading for production optimization.
======================================== */

export const routes: Routes = [

  // Redirect the default route to the dashboard.
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  // Lazy-load the dashboard component.
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./components/dashboard/dashboard.component')
        .then(m => m.DashboardComponent)
  },

  // Redirect unknown routes to the dashboard.
  {
    path: '**',
    redirectTo: 'dashboard'
  }

];
