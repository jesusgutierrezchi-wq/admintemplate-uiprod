import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-label',
  standalone: true,
  template: `
    <label
      [for]="for()"
      class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
    >
      <ng-content />
      @if (required()) {
        <span class="text-red-500" aria-hidden="true"> *</span>
      }
    </label>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LabelComponent {
  readonly for = input<string | undefined>(undefined);
  readonly required = input(false);
}
