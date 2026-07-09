import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NAV_ITEMS, NavItem } from '../nav-items';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  readonly collapsed = input(false);
  readonly mobileOpen = input(false);

  readonly collapseToggle = output<void>();
  readonly linkActivated = output<void>();

  readonly navItems: NavItem[] = NAV_ITEMS;

  private readonly expandedLabels = signal<ReadonlySet<string>>(new Set());

  readonly asideClasses = computed(() => {
    const widthClass = this.collapsed() ? 'lg:w-20' : 'lg:w-64';
    const translateClass = this.mobileOpen() ? 'translate-x-0' : '-translate-x-full';
    // Dark chrome regardless of theme: slate-900 stands out against the light
    // mode's light content, slate-950 matches the dark mode content surface.
    return `fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-800 bg-slate-900 transition-[width,transform] duration-200 ease-in-out dark:bg-slate-950 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${widthClass} ${translateClass}`;
  });

  isExpanded(item: NavItem): boolean {
    return this.expandedLabels().has(item.label);
  }

  toggleSubmenu(item: NavItem): void {
    this.expandedLabels.update((labels) => {
      const next = new Set(labels);
      if (next.has(item.label)) {
        next.delete(item.label);
      } else {
        next.add(item.label);
      }
      return next;
    });
  }
}
