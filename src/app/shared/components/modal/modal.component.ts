import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  input,
  output,
  viewChild,
} from '@angular/core';

/**
 * Wraps the native `<dialog>` element, which gives us focus-trapping, ESC-to-close,
 * and top-layer rendering for free — no CDK overlay needed. Toggle via the
 * `open` input; the component calls `showModal()`/`close()` imperatively to match.
 */
@Component({
  selector: 'app-modal',
  standalone: true,
  templateUrl: './modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalComponent {
  readonly open = input(false);
  readonly title = input<string | undefined>(undefined);
  readonly closed = output<void>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const dialogEl = this.dialog().nativeElement;
      if (this.open() && !dialogEl.open) {
        dialogEl.showModal();
      } else if (!this.open() && dialogEl.open) {
        dialogEl.close();
      }
    });
  }

  handleBackdropClick(event: MouseEvent, dialogEl: HTMLDialogElement): void {
    if (event.target === dialogEl) {
      dialogEl.close();
    }
  }
}
