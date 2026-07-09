import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ProblemDetails } from '../models/problem-details.model';
import { ToastService } from '../services/toast.service';

/**
 * Normalizes every failed request into a `ProblemDetails` (the .NET backend's
 * error shape) and surfaces it as a toast. 401s are skipped here — they're
 * handled (refresh + retry, or logout) by `jwtInterceptor`, which sits closer
 * to the backend in the chain and re-throws only unrecoverable errors.
 * `/auth/*` requests (login, refresh) are also skipped: a failed silent
 * refresh on app load is routine, not an error, and login failures already
 * get an inline message from `LoginComponent` — neither needs a global toast.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toast = inject(ToastService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const problem = toProblemDetails(error);
      const isAuthEndpoint = req.url.includes('/auth/');

      if (error.status !== 401 && !isAuthEndpoint) {
        toast.error(problem.title, problem.detail);
      }

      return throwError(() => problem);
    }),
  );
};

function toProblemDetails(error: HttpErrorResponse): ProblemDetails {
  const body = error.error;

  if (body && typeof body === 'object' && 'title' in body && 'status' in body) {
    return body as ProblemDetails;
  }

  return {
    title: error.statusText || 'Unexpected error',
    status: error.status,
    detail: typeof body === 'string' && body.length > 0 ? body : error.message,
  };
}
