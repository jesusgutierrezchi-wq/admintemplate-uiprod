import { Injectable, signal } from '@angular/core';

export type ToastVariant = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: number;
  variant: ToastVariant;
  title: string;
  message?: string;
}

const DEFAULT_DURATION_MS = 5000;

/**
 * App-wide toast queue. `ToastComponent` (shared/components) renders whatever
 * is in `toasts`; this service only owns the state and auto-dismiss timers.
 */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly toastsSignal = signal<Toast[]>([]);
  private nextId = 0;

  readonly toasts = this.toastsSignal.asReadonly();

  success(title: string, message?: string, duration = DEFAULT_DURATION_MS): void {
    this.show('success', title, message, duration);
  }

  error(title: string, message?: string, duration = DEFAULT_DURATION_MS): void {
    this.show('error', title, message, duration);
  }

  info(title: string, message?: string, duration = DEFAULT_DURATION_MS): void {
    this.show('info', title, message, duration);
  }

  warning(title: string, message?: string, duration = DEFAULT_DURATION_MS): void {
    this.show('warning', title, message, duration);
  }

  dismiss(id: number): void {
    this.toastsSignal.update((toasts) => toasts.filter((toast) => toast.id !== id));
  }

  private show(
    variant: ToastVariant,
    title: string,
    message: string | undefined,
    duration: number,
  ): void {
    const id = ++this.nextId;
    this.toastsSignal.update((toasts) => [...toasts, { id, variant, title, message }]);

    if (duration > 0) {
      setTimeout(() => this.dismiss(id), duration);
    }
  }
}
