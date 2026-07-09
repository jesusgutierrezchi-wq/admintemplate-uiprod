import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info';

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400',
  warning: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-400',
  danger: 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-400',
  info: 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400',
};

@Component({
  selector: 'app-badge',
  standalone: true,
  template: `
    <span
      [class]="classes()"
      class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
    >
      <ng-content />
    </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeComponent {
  readonly variant = input<BadgeVariant>('default');

  readonly classes = computed(() => VARIANT_CLASSES[this.variant()]);
}
