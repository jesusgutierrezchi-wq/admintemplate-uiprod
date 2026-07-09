import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';
import { BadgeComponent } from '../../shared/components/badge/badge.component';
import { CardComponent } from '../../shared/components/card/card.component';
import { SeparatorComponent } from '../../shared/components/separator/separator.component';
import { TabItem, TabsComponent } from '../../shared/components/tabs/tabs.component';
import { getInitials } from '../../shared/utils/get-initials';
import { ACTIVITY_FEED, PERSONAL_INFO, PROFILE_DETAILS, SECURITY_SESSIONS } from './profile-data';

const TABS: TabItem[] = [
  { id: 'personal', label: 'Personal Info' },
  { id: 'security', label: 'Security' },
  { id: 'activity', label: 'Activity' },
];

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [BadgeComponent, CardComponent, SeparatorComponent, TabsComponent],
  templateUrl: './user-profile.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserProfileComponent {
  private readonly authService = inject(AuthService);

  readonly currentUser = this.authService.currentUser;
  readonly profile = PROFILE_DETAILS;
  readonly personalInfo = PERSONAL_INFO;
  readonly securitySessions = SECURITY_SESSIONS;
  readonly activityFeed = ACTIVITY_FEED;

  readonly tabs = TABS;
  readonly activeTabId = signal('personal');

  readonly initials = computed(() => getInitials(this.currentUser()?.displayName));

  readonly roleLabel = computed(() => {
    const roles = this.currentUser()?.roles ?? [];
    if (roles.includes('admin')) {
      return 'Administrator';
    }
    if (roles.includes('viewer')) {
      return 'Viewer';
    }
    return 'User';
  });
}
