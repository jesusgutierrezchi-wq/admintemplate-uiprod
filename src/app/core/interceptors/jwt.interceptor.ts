import { HttpErrorResponse, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from '../auth/auth.service';

/**
 * Attaches the bearer token to outgoing API requests and, on a 401, attempts
 * one silent refresh + retry before giving up and logging the user out.
 * Must run closer to the backend than `errorInterceptor` (see app.config.ts)
 * so a recoverable 401 never reaches the global error toast.
 */
export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const isApiRequest = req.url.startsWith(environment.apiBaseUrl);
  // Login/refresh/logout must never trigger a refresh-and-retry loop against themselves.
  const isAuthEndpoint = req.url.includes('/auth/');

  const authorizedReq = withBearerToken(req, isApiRequest ? authService.getAccessToken() : null);

  return next(authorizedReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (!isApiRequest || isAuthEndpoint || error.status !== 401) {
        return throwError(() => error);
      }

      return authService.refreshSession().pipe(
        switchMap((user) => {
          if (!user) {
            authService.logout();
            return throwError(() => error);
          }
          return next(withBearerToken(req, authService.getAccessToken()));
        }),
      );
    }),
  );
};

function withBearerToken<T>(req: HttpRequest<T>, token: string | null): HttpRequest<T> {
  return token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
}
