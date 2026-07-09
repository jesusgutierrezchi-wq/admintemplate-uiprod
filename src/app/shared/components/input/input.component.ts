import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  input,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { LabelComponent } from '../label/label.component';

export type InputType = 'text' | 'email' | 'password' | 'number' | 'search' | 'tel';

let nextId = 0;

const BASE_CLASSES =
  'w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 ' +
  'focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50 ' +
  'dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500';

const DEFAULT_STATE_CLASSES =
  'border-slate-300 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-700';

const ERROR_STATE_CLASSES = 'border-red-500 focus:border-red-500 focus:ring-red-500/20';

/** Reactive-forms compatible text input. Use with `formControlName`/`[formControl]`/`[(ngModel)]`. */
@Component({
  selector: 'app-input',
  standalone: true,
  imports: [LabelComponent],
  templateUrl: './input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
})
export class InputComponent implements ControlValueAccessor {
  readonly inputId = `app-input-${nextId++}`;

  readonly label = input<string | undefined>(undefined);
  readonly type = input<InputType>('text');
  readonly placeholder = input('');
  readonly hint = input<string | undefined>(undefined);
  readonly errorMessage = input<string | undefined>(undefined);
  readonly autocomplete = input<string | undefined>(undefined);
  readonly required = input(false);

  readonly value = signal('');
  readonly disabled = signal(false);

  readonly fieldClasses = computed(
    () => `${BASE_CLASSES} ${this.errorMessage() ? ERROR_STATE_CLASSES : DEFAULT_STATE_CLASSES}`,
  );

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  handleInput(value: string): void {
    this.value.set(value);
    this.onChange(value);
  }

  handleBlur(): void {
    this.onTouched();
  }
}
