import { Injectable, computed, signal } from '@angular/core';
import { Client, ClientInput } from './client.model';

const INITIAL_CLIENTS: Client[] = [
  {
    id: '1',
    name: 'Banco Atlántico',
    contactName: 'Marta Gómez',
    email: 'marta.gomez@bancoatlantico.com',
    phone: '+1 809 555 0142',
    industry: 'Banking',
    status: 'active',
    createdAt: '2025-08-12T09:30:00.000Z',
  },
  {
    id: '2',
    name: 'NovaPay Fintech',
    contactName: 'Daniel Reyes',
    email: 'daniel.reyes@novapay.io',
    phone: '+1 829 555 0198',
    industry: 'Fintech',
    status: 'active',
    createdAt: '2025-09-03T14:15:00.000Z',
  },
  {
    id: '3',
    name: 'Secretaría de Hacienda',
    contactName: 'Luis Fernández',
    email: 'lfernandez@hacienda.gob',
    phone: '+1 809 555 0177',
    industry: 'Government',
    status: 'pending',
    createdAt: '2025-09-20T11:00:00.000Z',
  },
  {
    id: '4',
    name: 'MediCore Health Systems',
    contactName: 'Ana Beltrán',
    email: 'ana.beltran@medicore.com',
    phone: '+1 809 555 0163',
    industry: 'Healthcare',
    status: 'active',
    createdAt: '2025-10-01T08:45:00.000Z',
  },
  {
    id: '5',
    name: 'RetailMax Corp',
    contactName: 'Carlos Peña',
    email: 'carlos.pena@retailmax.com',
    phone: '+1 829 555 0121',
    industry: 'Retail',
    status: 'inactive',
    createdAt: '2025-06-18T16:20:00.000Z',
  },
  {
    id: '6',
    name: 'Global Insurance Group',
    contactName: 'Sofía Ramírez',
    email: 'sofia.ramirez@globalinsurance.com',
    phone: '+1 809 555 0109',
    industry: 'Insurance',
    status: 'active',
    createdAt: '2025-10-14T10:10:00.000Z',
  },
  {
    id: '7',
    name: 'TechNova Solutions',
    contactName: 'Jorge Salazar',
    email: 'jorge.salazar@technova.dev',
    phone: '+1 829 555 0155',
    industry: 'Technology',
    status: 'active',
    createdAt: '2025-11-02T13:40:00.000Z',
  },
  {
    id: '8',
    name: 'Industrias del Norte',
    contactName: 'Patricia Vega',
    email: 'patricia.vega@indnorte.com',
    phone: '+1 809 555 0188',
    industry: 'Manufacturing',
    status: 'inactive',
    createdAt: '2025-05-27T09:00:00.000Z',
  },
  {
    id: '9',
    name: 'Banco Ceibal',
    contactName: 'Ricardo Nuñez',
    email: 'ricardo.nunez@bancoceibal.com',
    phone: '+1 809 555 0134',
    industry: 'Banking',
    status: 'pending',
    createdAt: '2025-11-19T15:55:00.000Z',
  },
  {
    id: '10',
    name: 'QuickPay Financial',
    contactName: 'Elena Ortiz',
    email: 'elena.ortiz@quickpay.com',
    phone: '+1 829 555 0166',
    industry: 'Fintech',
    status: 'active',
    createdAt: '2025-12-05T12:25:00.000Z',
  },
  {
    id: '11',
    name: 'Ministerio de Finanzas',
    contactName: 'Roberto Cabrera',
    email: 'rcabrera@finanzas.gob',
    phone: '+1 809 555 0112',
    industry: 'Government',
    status: 'active',
    createdAt: '2025-12-22T09:05:00.000Z',
  },
  {
    id: '12',
    name: 'HealthFirst Clinics',
    contactName: 'Gabriela Soto',
    email: 'gabriela.soto@healthfirst.com',
    phone: '+1 829 555 0173',
    industry: 'Healthcare',
    status: 'pending',
    createdAt: '2026-01-08T17:30:00.000Z',
  },
  {
    id: '13',
    name: 'UrbanMart Retail',
    contactName: 'Fernando Ibarra',
    email: 'fernando.ibarra@urbanmart.com',
    phone: '+1 809 555 0141',
    industry: 'Retail',
    status: 'active',
    createdAt: '2026-01-21T10:50:00.000Z',
  },
  {
    id: '14',
    name: 'AseguraTodo S.A.',
    contactName: 'Camila Rondón',
    email: 'camila.rondon@aseguratodo.com',
    phone: '+1 829 555 0129',
    industry: 'Insurance',
    status: 'inactive',
    createdAt: '2025-07-09T14:00:00.000Z',
  },
  {
    id: '15',
    name: 'ByteForge Technologies',
    contactName: 'Andrés Molina',
    email: 'andres.molina@byteforge.dev',
    phone: '+1 809 555 0197',
    industry: 'Technology',
    status: 'active',
    createdAt: '2026-02-03T11:15:00.000Z',
  },
];

/**
 * In-memory client store seeded with generated sample data. Stands in for a
 * future `GET/POST {apiBaseUrl}/clients` — swap this for `ApiService` calls
 * once that endpoint exists on the .NET backend.
 */
@Injectable({ providedIn: 'root' })
export class ClientService {
  private readonly clientsSignal = signal<Client[]>(INITIAL_CLIENTS);

  readonly clients = computed(() =>
    [...this.clientsSignal()].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  );

  add(input: ClientInput): Client {
    const client: Client = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    this.clientsSignal.update((clients) => [...clients, client]);
    return client;
  }
}
