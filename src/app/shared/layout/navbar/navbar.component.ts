import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { BreadcrumbService } from '../../../core/services/breadcrumb.service';
import { ThemeService } from '../../../core/services/theme.service';
import { BreadcrumbComponent } from '../../components/breadcrumb/breadcrumb.component';
import { getInitials } from '../../utils/get-initials';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [MatMenuModule, RouterLink, BreadcrumbComponent],
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {
  readonly menuToggle = output<void>();

  private readonly breadcrumbService = inject(BreadcrumbService);
  private readonly themeService = inject(ThemeService);
  private readonly authService = inject(AuthService);

  readonly breadcrumbs = this.breadcrumbService.breadcrumbs;
  readonly isDark = this.themeService.isDark;
  readonly currentUser = this.authService.currentUser;

  toggleTheme(): void {
    this.themeService.toggle();
  }

  logout(): void {
    this.authService.logout();
  }

  readonly initials = getInitials;
}
