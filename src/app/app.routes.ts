import { Routes } from '@angular/router';
import { RoleGuard } from './core/auth/role-guard';
import { RootRedirectGuard } from './core/auth/root-redirect.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    canActivate: [RootRedirectGuard],
    children: [],
  },
  {
    path: 'admin',
    canActivate: [RoleGuard],
    data: { role: 'admin' },
    loadComponent: () => import('./layouts/admin-shell/admin-shell').then((m) => m.AdminShell),
    children: [],
  },
  {
    path: 'tecnico',
    canActivate: [RoleGuard],
    data: { role: 'tecnico', subtitle: 'TÉCNICO' },
    loadComponent: () => import('./layouts/mobile-shell/mobile-shell').then((m) => m.MobileShell),
    children: [],
  },
  {
    path: 'atendente',
    canActivate: [RoleGuard],
    data: { role: 'atendente', subtitle: 'ATENDENTE' },
    loadComponent: () => import('./layouts/mobile-shell/mobile-shell').then((m) => m.MobileShell),
    children: [],
  },
  {
    path: 'acesso-negado',
    loadComponent: () => import('./pages/access-denied/access-denied').then((m) => m.AccessDenied),
  },
];
