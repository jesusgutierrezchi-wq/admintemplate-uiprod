import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService, ToastVariant } from '../../../core/services/toast.service';

const VARIANT_CLASSES: Record<ToastVariant, string> = {
  success:
    'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300',
  error:
    'border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-300',
  info: 'border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300',
  warning:
    'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-300',
};

const VARIANT_ICONS: Record<ToastVariant, string> = {
  success: 'check_circle',
  error: 'error',
  info: 'info',
  warning: 'warning',
};

/**
 * Single global toast region, mounted once in `AppComponent` so it renders
 * on every page (including the unauthenticated login screen). Reads
 * `ToastService` directly rather than via inputs — there's only ever one of these.
 */
@Component({
  selector: 'app-toast-container',
  standalone: true,
  templateUrl: './toast-container.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastContainerComponent {
  private readonly toastService = inject(ToastService);

  readonly toasts = this.toastService.toasts;

  variantClasses(variant: ToastVariant): string {
    return VARIANT_CLASSES[variant];
  }

  variantIcon(variant: ToastVariant): string {
    return VARIANT_ICONS[variant];
  }

  dismiss(id: number): void {
    this.toastService.dismiss(id);
  }
}
