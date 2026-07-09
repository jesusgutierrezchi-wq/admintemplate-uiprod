import { UserRole } from '../../core/auth/auth.model';

export interface NavItem {
  label: string;
  icon: string;
  route?: string;
  roles?: UserRole[];
  children?: NavItem[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
  { label: 'Clients', icon: 'group', route: '/clients' },
  { label: 'User Profile', icon: 'person', route: '/user-profile' },
];
