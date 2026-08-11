import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { AuthGuardData, createAuthGuard } from 'keycloak-angular';

export type AppRole = 'admin' | 'tecnico' | 'atendente';

export type RoleAccessResult = 'allow' | 'deny' | 'unauthenticated';

/** Pure decision logic, kept free of Angular DI so it can be unit-tested directly. */
export function resolveRoleAccess(
  authenticated: boolean,
  realmRoles: string[],
  requiredRole: AppRole | undefined,
): RoleAccessResult {
  if (!authenticated) {
    return 'unauthenticated';
  }
  if (!requiredRole) {
    return 'deny';
  }
  return realmRoles.includes(requiredRole) ? 'allow' : 'deny';
}

/** Maps a user's realm roles to the route they should land on after login. */
export function roleHomePath(realmRoles: string[]): string | null {
  if (realmRoles.includes('admin')) {
    return '/admin';
  }
  if (realmRoles.includes('tecnico')) {
    return '/tecnico';
  }
  if (realmRoles.includes('atendente')) {
    return '/atendente';
  }
  return null;
}

const isRoleAccessAllowed = async (
  route: ActivatedRouteSnapshot,
  _state: RouterStateSnapshot,
  authData: AuthGuardData,
): Promise<boolean | UrlTree> => {
  const router = inject(Router);
  const requiredRole = route.data['role'] as AppRole | undefined;
  const result = resolveRoleAccess(
    authData.authenticated,
    authData.grantedRoles.realmRoles,
    requiredRole,
  );

  if (result === 'allow') {
    return true;
  }
  return router.parseUrl('/acesso-negado');
};

export const RoleGuard: CanActivateFn = createAuthGuard(isRoleAccessAllowed);
