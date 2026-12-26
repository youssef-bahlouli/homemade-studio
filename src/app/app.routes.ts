import { Routes } from '@angular/router';

/** Page titles depend on the language, so App sets them. */
export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home').then((m) => m.Home) },
  { path: 'projects', loadComponent: () => import('./pages/projects').then((m) => m.Projects) },
  {
    path: 'projects/:id',
    loadComponent: () => import('./pages/project').then((m) => m.ProjectPage),
  },
  { path: 'downloads', loadComponent: () => import('./pages/downloads').then((m) => m.Downloads) },
  { path: 'docs', pathMatch: 'full', redirectTo: 'docs/intro' },
  { path: 'docs/:id', loadComponent: () => import('./pages/docs').then((m) => m.Docs) },
  { path: 'team', loadComponent: () => import('./pages/team').then((m) => m.Team) },
  { path: 'work-with-us', loadComponent: () => import('./pages/work').then((m) => m.Work) },
  { path: '**', loadComponent: () => import('./pages/not-found').then((m) => m.NotFound) },
];
