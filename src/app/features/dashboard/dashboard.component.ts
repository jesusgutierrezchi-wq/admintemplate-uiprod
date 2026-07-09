import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CardComponent } from '../../shared/components/card/card.component';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { TableColumn, TableComponent } from '../../shared/components/table/table.component';
import { ClientService } from '../clients/client.service';
import { latestRevenueTrend } from './revenue-data';
import { RevenueChartComponent } from './revenue-chart/revenue-chart.component';

interface RecentClientRow {
  name: string;
  status: string;
  createdAt: string;
}

const RECENT_COLUMNS: TableColumn<RecentClientRow>[] = [
  { key: 'name', header: 'Client' },
  { key: 'status', header: 'Status' },
  { key: 'createdAt', header: 'Created' },
];

const DATE_FORMAT: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, CardComponent, StatCardComponent, TableComponent, RevenueChartComponent],
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  private readonly clientService = inject(ClientService);

  readonly recentColumns = RECENT_COLUMNS;
  readonly revenueTrend = latestRevenueTrend();

  readonly totalClients = computed(() => this.clientService.clients().length);

  readonly activeClients = computed(
    () => this.clientService.clients().filter((client) => client.status === 'active').length,
  );

  readonly activeSharePercent = computed(() => {
    const total = this.totalClients();
    return total === 0
      ? '0% of total'
      : `${Math.round((this.activeClients() / total) * 100)}% of total`;
  });

  readonly newClientsTrend = computed(() => {
    const cutoff = Date.now() - THIRTY_DAYS_MS;
    const count = this.clientService
      .clients()
      .filter((client) => new Date(client.createdAt).getTime() >= cutoff).length;
    return {
      value: count > 0 ? `+${count} this month` : 'No new clients',
      direction: count > 0 ? ('up' as const) : ('neutral' as const),
    };
  });

  readonly recentClients = computed<RecentClientRow[]>(() =>
    this.clientService
      .clients()
      .slice(0, 5)
      .map((client) => ({
        name: client.name,
        status: client.status.charAt(0).toUpperCase() + client.status.slice(1),
        createdAt: new Date(client.createdAt).toLocaleDateString('en-US', DATE_FORMAT),
      })),
  );
}
