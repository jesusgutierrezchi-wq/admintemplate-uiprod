import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type SpinnerSize = 'sm' | 'md' | 'lg';

const SIZE_CLASSES: Record<SpinnerSize, string> = {
  sm: 'h-4 w-4 border-2',
  md: 'h-6 w-6 border-2',
  lg: 'h-10 w-10 border-[3px]',
};

@Component({
  selector: 'app-spinner',
  standalone: true,
  template: `
    <span
      [class]="classes()"
      class="inline-block animate-spin rounded-full border-slate-200 border-t-blue-600 dark:border-slate-700 dark:border-t-blue-500"
      role="status"
    >
      <span class="sr-only">Loading...</span>
    </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpinnerComponent {
  readonly size = input<SpinnerSize>('md');

  readonly classes = computed(() => SIZE_CLASSES[this.size()]);
}
