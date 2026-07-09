import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { ModalComponent } from '../../../shared/components/modal/modal.component';
import { TableColumn, TableComponent } from '../../../shared/components/table/table.component';
import { ClientService } from '../client.service';
import { NewClientComponent } from '../new-client/new-client.component';

interface ClientRow {
  name: string;
  contactName: string;
  email: string;
  industry: string;
  status: string;
  createdAt: string;
}

const COLUMNS: TableColumn<ClientRow>[] = [
  { key: 'name', header: 'Client' },
  { key: 'contactName', header: 'Contact' },
  { key: 'email', header: 'Email' },
  { key: 'industry', header: 'Industry' },
  { key: 'status', header: 'Status' },
  { key: 'createdAt', header: 'Created' },
];

const DATE_FORMAT: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };

@Component({
  selector: 'app-clients-list',
  standalone: true,
  imports: [ButtonComponent, TableComponent, ModalComponent, NewClientComponent],
  templateUrl: './clients-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientsListComponent {
  private readonly clientService = inject(ClientService);

  readonly columns = COLUMNS;
  readonly showNewClientModal = signal(false);

  readonly rows = computed<ClientRow[]>(() =>
    this.clientService.clients().map((client) => ({
      name: client.name,
      contactName: client.contactName,
      email: client.email,
      industry: client.industry,
      status: client.status.charAt(0).toUpperCase() + client.status.slice(1),
      createdAt: new Date(client.createdAt).toLocaleDateString('en-US', DATE_FORMAT),
    })),
  );

  closeModal(): void {
    this.showNewClientModal.set(false);
  }
}
