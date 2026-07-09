import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export interface TableColumn<T> {
  key: keyof T & string;
  header: string;
  align?: 'left' | 'center' | 'right';
}

/**
 * Generic, presentation-only data table: renders whatever rows/columns it's
 * given, plus loading-skeleton and empty states. No sorting/pagination/filtering —
 * that's business logic the consuming feature owns.
 */
@Component({
  selector: 'app-table',
  standalone: true,
  templateUrl: './table.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableComponent<T extends object> {
  readonly columns = input.required<TableColumn<T>[]>();
  readonly rows = input<T[]>([]);
  readonly loading = input(false);
  readonly emptyMessage = input('No data to display.');

  readonly skeletonRows = Array.from({ length: 5 });
}
