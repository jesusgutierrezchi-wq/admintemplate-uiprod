import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiService } from '../services/api.service';
import { AuthSession, AuthUser, LoginRequest, UserRole } from './auth.model';

/**
 * Holds the access token in memory only (never localStorage) and relies on an
 * httpOnly refresh-token cookie for silent re-authentication, per OWASP
 * guidance for SPA token storage. Every request/response goes through
 * `withCredentials: true` so the browser attaches/receives that cookie.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly router = inject(Router);

  private readonly accessToken = signal<string | null>(null);
  private readonly user = signal<AuthUser | null>(null);

  readonly currentUser = this.user.asReadonly();
  readonly isAuthenticated = computed(() => this.accessToken() !== null);

  login(credentials: LoginRequest): Observable<AuthUser> {
    return this.api.post<AuthSession>('/auth/login', credentials, { withCredentials: true }).pipe(
      tap((session) => this.setSession(session)),
      map((session) => session.user),
    );
  }

  logout(): void {
    this.clearSession();
    void this.router.navigate(['/login']);
  }

  /** Attempts to exchange the httpOnly refresh cookie for a new access token. */
  refreshSession(): Observable<AuthUser | null> {
    return this.api
      .post<AuthSession>(environment.tokenRefreshEndpoint, {}, { withCredentials: true })
      .pipe(
        tap((session) => this.setSession(session)),
        map((session) => session.user),
        catchError(() => {
          this.clearSession();
          return of(null);
        }),
      );
  }

  getAccessToken(): string | null {
    return this.accessToken();
  }

  hasRole(role: UserRole): boolean {
    return this.user()?.roles.includes(role) ?? false;
  }

  hasAnyRole(roles: readonly UserRole[]): boolean {
    return roles.length === 0 || roles.some((role) => this.hasRole(role));
  }

  private setSession(session: AuthSession): void {
    this.accessToken.set(session.accessToken);
    this.user.set(session.user);
  }

  private clearSession(): void {
    this.accessToken.set(null);
    this.user.set(null);
  }
}
