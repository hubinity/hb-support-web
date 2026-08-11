import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import Keycloak from 'keycloak-js';
import { roleHomePath } from './role-guard';

/** Sends an authenticated user straight to their persona's home route. */
export const RootRedirectGuard: CanActivateFn = () => {
  const keycloak = inject(Keycloak);
  const router = inject(Router);
  const realmRoles = keycloak.realmAccess?.roles ?? [];
  const homePath = roleHomePath(realmRoles);
  return router.parseUrl(homePath ?? '/acesso-negado');
};
