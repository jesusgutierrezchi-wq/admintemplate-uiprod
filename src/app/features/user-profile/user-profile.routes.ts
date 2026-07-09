import { Routes } from '@angular/router';
import { UserProfileComponent } from './user-profile.component';

export const USER_PROFILE_ROUTES: Routes = [
  {
    path: '',
    component: UserProfileComponent,
    title: 'User Profile',
    data: { breadcrumb: 'User Profile' },
  },
];
