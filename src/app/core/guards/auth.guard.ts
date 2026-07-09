import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { AuthService } from '../auth/auth.service';

/**
 * Guards the shell route. A missing in-memory access token doesn't
 * necessarily mean the user is logged out — it also happens on a hard page
 * refresh — so this attempts one silent refresh via the httpOnly cookie
 * before redirecting to `/login`.
 */
export const authGuard: CanActivateFn = (_route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  return authService
    .refreshSession()
    .pipe(
      map((user) =>
        user ? true : router.createUrlTree(['/login'], { queryParams: { redirectTo: state.url } }),
      ),
    );
};
