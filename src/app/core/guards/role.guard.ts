import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { UserRole } from '../auth/auth.model';

/**
 * Restricts a route to specific roles, declared via route data:
 * `{ path: 'admin', canActivate: [roleGuard], data: { roles: ['admin'] } }`
 * A route with no `roles` data is treated as accessible to any authenticated user.
 */
export const roleGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const allowedRoles = (route.data['roles'] as UserRole[] | undefined) ?? [];

  return authService.hasAnyRole(allowedRoles) ? true : router.createUrlTree(['/dashboard']);
};
