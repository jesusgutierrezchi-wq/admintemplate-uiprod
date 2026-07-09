import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-separator',
  standalone: true,
  template: `<div
    [class]="classes()"
    role="separator"
    [attr.aria-orientation]="orientation()"
  ></div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SeparatorComponent {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');

  readonly classes = computed(() =>
    this.orientation() === 'horizontal'
      ? 'h-px w-full bg-slate-200 dark:bg-slate-800'
      : 'h-full w-px bg-slate-200 dark:bg-slate-800',
  );
}
