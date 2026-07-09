import { ChangeDetectionStrategy, Component, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { LabelComponent } from '../label/label.component';

export interface SelectOption {
  label: string;
  value: string;
}

let nextId = 0;

/** Reactive-forms compatible select. Use with `formControlName`/`[formControl]`/`[(ngModel)]`. */
@Component({
  selector: 'app-select',
  standalone: true,
  imports: [LabelComponent],
  templateUrl: './select.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true,
    },
  ],
})
export class SelectComponent implements ControlValueAccessor {
  readonly inputId = `app-select-${nextId++}`;

  readonly label = input<string | undefined>(undefined);
  readonly options = input.required<SelectOption[]>();
  readonly placeholder = input<string | undefined>(undefined);
  readonly errorMessage = input<string | undefined>(undefined);
  readonly required = input(false);

  readonly value = signal('');
  readonly disabled = signal(false);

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

  handleChange(value: string): void {
    this.value.set(value);
    this.onChange(value);
  }

  handleBlur(): void {
    this.onTouched();
  }
}
