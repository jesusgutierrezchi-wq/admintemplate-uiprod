import { ChangeDetectionStrategy, Component, input, output, viewChild } from '@angular/core';
import { MatMenu, MatMenuModule } from '@angular/material/menu';

export interface DropdownMenuItem {
  label: string;
  icon?: string;
  action: string;
  danger?: boolean;
}

/**
 * Data-driven menu panel built on `MatMenu` (for overlay positioning, focus
 * management and keyboard nav). Exposes its panel so any element can trigger
 * it: `<app-dropdown-menu #dd [items]="items" />` then
 * `<button [matMenuTriggerFor]="dd.menu()">Options</button>`.
 */
@Component({
  selector: 'app-dropdown-menu',
  standalone: true,
  imports: [MatMenuModule],
  templateUrl: './dropdown-menu.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DropdownMenuComponent {
  readonly items = input.required<DropdownMenuItem[]>();
  readonly itemSelected = output<string>();

  readonly menu = viewChild.required(MatMenu);
}
