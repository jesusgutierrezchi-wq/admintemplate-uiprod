import { Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter, map, startWith } from 'rxjs';

export interface BreadcrumbItem {
  label: string;
  url: string;
}

/**
 * Derives breadcrumb trail from each activated route's `data.breadcrumb`
 * (set per-route in each feature's *.routes.ts). Routes without a
 * `breadcrumb` entry are skipped rather than shown blank.
 */
@Injectable({ providedIn: 'root' })
export class BreadcrumbService {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  readonly breadcrumbs = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      startWith(null),
      map(() => this.buildBreadcrumbs(this.activatedRoute.root.snapshot)),
    ),
    { initialValue: [] as BreadcrumbItem[] },
  );

  private buildBreadcrumbs(
    snapshot: ActivatedRouteSnapshot,
    parentUrl = '',
    breadcrumbs: BreadcrumbItem[] = [],
  ): BreadcrumbItem[] {
    const routeUrl = snapshot.url.map((segment) => segment.path).join('/');
    const url = routeUrl ? `${parentUrl}/${routeUrl}` : parentUrl;

    const label = snapshot.data['breadcrumb'] as string | undefined;
    const previous = breadcrumbs[breadcrumbs.length - 1];

    if (label && label !== previous?.label) {
      // A new, distinct step in the trail.
      breadcrumbs.push({ label, url: url || '/' });
    } else if (label && previous) {
      // Router's default `emptyOnly` param/data inheritance means an empty-path
      // child re-reports its parent's `data.breadcrumb` verbatim — not a new
      // step, just a deeper URL for the same one. Keep the more specific URL.
      previous.url = url || '/';
    }

    for (const child of snapshot.children) {
      this.buildBreadcrumbs(child, url, breadcrumbs);
    }

    return breadcrumbs;
  }
}
