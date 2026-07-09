export type ClientStatus = 'active' | 'inactive' | 'pending';

export type ClientIndustry =
  | 'Banking'
  | 'Fintech'
  | 'Government'
  | 'Healthcare'
  | 'Retail'
  | 'Insurance'
  | 'Technology'
  | 'Manufacturing';

export interface Client {
  id: string;
  name: string;
  contactName: string;
  email: string;
  phone: string;
  industry: ClientIndustry;
  status: ClientStatus;
  createdAt: string;
}

export type ClientInput = Omit<Client, 'id' | 'createdAt'>;
