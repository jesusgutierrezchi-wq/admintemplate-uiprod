import { Routes } from '@angular/router';
import { ClientsListComponent } from './clients-list/clients-list.component';

export const CLIENTS_ROUTES: Routes = [
  { path: '', component: ClientsListComponent, title: 'Clients', data: { breadcrumb: 'Clients' } },
];
