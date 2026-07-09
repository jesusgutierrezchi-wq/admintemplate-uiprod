# Admin Template UI Pro

Production-ready Angular admin dashboard template: standalone components, Angular Material (M3) + Tailwind CSS theming with dark mode, JWT authentication, and a feature-based, lazy-loaded architecture built to sit in front of a .NET backend.

## Stack

- Angular 22 (standalone components, signals, strict TypeScript)
- Angular Material (M3 theming via `mat.theme()`) + Tailwind CSS v4
- RxJS for reactive state and HTTP streams
- JWT auth: in-memory access token, httpOnly-cookie refresh, functional guards/interceptors
- ESLint (`angular-eslint`) + Prettier
- Docker (multi-stage) + Nginx
- Azure Pipelines (install → lint → test → build → docker build/push)

## Architecture

```
src/app/
├── core/            # Singletons: auth, guards, interceptors, base services
│   ├── auth/        # AuthService + auth models
│   ├── guards/       # authGuard, roleGuard (functional CanActivateFn)
│   ├── interceptors/ # jwtInterceptor, errorInterceptor
│   ├── models/       # ProblemDetails (.NET error shape)
│   └── services/     # ApiService, ThemeService, ToastService, BreadcrumbService
├── shared/          # UI layer: pure, reusable building blocks
│   ├── components/   # Button, Card, Input, Select, Checkbox, Table, Modal, Tabs, Toast, ...
│   ├── directives/   # TooltipDirective
│   └── layout/       # Shell, Sidebar, Navbar, Footer
├── features/        # Lazy-loaded business modules
│   ├── auth/login/
│   ├── dashboard/
│   ├── clients/
│   └── user-profile/
├── app.routes.ts
├── app.config.ts
└── app.component.ts
```

Each feature owns its own `*.routes.ts` and is loaded via `loadChildren`, so adding a feature never touches `app.routes.ts` beyond one line. The authenticated area is wrapped by `ShellComponent` (sidebar + navbar + footer) behind `authGuard`; `/login` sits outside the shell.

## Getting started

```bash
npm install
npm start          # ng serve, http://localhost:4200
```

Without a backend, the login page still renders correctly — the login/refresh calls fail gracefully with an inline error instead of a global toast. Point the app at your real .NET API by editing `apiBaseUrl` in `src/environments/environment.development.ts`.

### Explore the template without a backend

`environment.development.ts` ships pointed at a throwaway local mock API (`mock-server/`) so you can log in and see every screen — shell, sidebar, dark mode, dashboard, clients, user profile — without a .NET backend running yet.

```bash
npm run mock-api    # in a second terminal, http://localhost:3000
```

Demo credentials:

| Email | Password |
| --- | --- |
| `admin@admintemplate.dev` | `Admin123!` |

Anything else is rejected with the same inline "Invalid email or password" error a real backend would produce. The mock also sets a real httpOnly refresh cookie, so the session survives a page reload — the same silent-refresh path `authGuard` uses in production. It's a dev-only tool, not wired into the Angular build; delete `mock-server/` and the `mock-api` script whenever you have a real API, and repoint `apiBaseUrl`.

### Common scripts

| Command | Purpose |
| --- | --- |
| `npm start` | Dev server (`environment.development.ts`) |
| `npm run mock-api` | Throwaway local auth API for exploring the template |
| `npm run build` | Production build (`environment.production.ts`) → `dist/admin-template-ui-pro/browser` |
| `npm test` | Unit tests (Vitest) |
| `npm run lint` | ESLint (TS + template a11y rules) |
| `npm run format` / `format:check` | Prettier write / check |

## Authentication

- `AuthService` (`core/auth/auth.service.ts`) keeps the access token **in memory only** (never localStorage) and exchanges an httpOnly refresh cookie for a new one via `refreshSession()`.
- `authGuard` protects the shell route; on a cold load (no in-memory token — e.g. after a page refresh) it attempts one silent `refreshSession()` before redirecting to `/login`.
- `roleGuard` restricts a route by `data: { roles: ['admin'] }`.
- `jwtInterceptor` attaches `Authorization: Bearer <token>` to API requests and retries once after a silent refresh on 401. `errorInterceptor` normalizes failures into the backend's `ProblemDetails` shape and shows a toast — except for `/auth/*` calls and 401s, which the guard/interceptor/login form already handle inline.

Wire these up against your real .NET endpoints:

- `POST {apiBaseUrl}/auth/login` → `{ accessToken, expiresAt, user }`
- `POST {apiBaseUrl}/auth/refresh` (cookie-based) → same shape
- Error responses should follow RFC 7807 (`ProblemDetails`) — see `core/models/problem-details.model.ts`.

## Theming & dark mode

Tailwind (`src/assets/styles/tailwind.css`) and Angular Material (`src/styles.scss`) share one switch: the `.dark` class on `<html>`. `ThemeService` toggles it and persists the choice to `localStorage`; `index.html` applies the stored value before Angular bootstraps to avoid a flash of the wrong theme. Toggle it from the navbar's sun/moon button.

## Environments

| File | Used by |
| --- | --- |
| `environment.ts` | Fallback import target (swapped via `fileReplacements`) |
| `environment.development.ts` | `ng serve`, `ng build -c development` |
| `environment.production.ts` | `ng build -c production` (default) |

## Docker

```bash
docker build -t admin-template-ui-pro .
docker run -p 8080:80 admin-template-ui-pro
```

The image is a multi-stage build (Node → Nginx). `nginx.conf` serves the SPA with `try_files` fallback, gzip, long-lived caching for hashed assets, and security headers, and proxies `/api/` to a `backend` upstream — update the `proxy_pass` in `nginx.conf` to point at your real API service before deploying.

## CI/CD

`azure-pipelines.yml` runs Install → Lint → Test → Build → Docker build/push (the last stage only on `main`). Configure a `dockerRegistryServiceConnection` pipeline variable pointing at your container registry before enabling the Docker stage.

## Naming conventions

- Components: `PascalCase` + `Component` suffix, files `kebab-case.component.ts`
- Services: `PascalCase` + `Service` suffix, files `kebab-case.service.ts`
- Guards/interceptors: functional (`authGuard`, `jwtInterceptor`), files `kebab-case.guard.ts` / `.interceptor.ts`
- Feature folders: `kebab-case` (e.g. `user-profile/`)
