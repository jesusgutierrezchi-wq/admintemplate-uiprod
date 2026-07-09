import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

export interface TabItem {
  id: string;
  label: string;
}

/**
 * Renders the tab strip only; the consumer projects each panel's content
 * conditionally based on `activeId`, e.g. `@if (activeId() === 'overview') { ... }`.
 */
@Component({
  selector: 'app-tabs',
  standalone: true,
  templateUrl: './tabs.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsComponent {
  readonly tabs = input.required<TabItem[]>();
  readonly activeId = model.required<string>();
}
