import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastService } from '../../../core/services/toast.service';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { InputComponent } from '../../../shared/components/input/input.component';
import { SelectComponent, SelectOption } from '../../../shared/components/select/select.component';
import { ClientIndustry, ClientStatus } from '../client.model';
import { ClientService } from '../client.service';

const INDUSTRY_OPTIONS: SelectOption[] = [
  { label: 'Banking', value: 'Banking' },
  { label: 'Fintech', value: 'Fintech' },
  { label: 'Government', value: 'Government' },
  { label: 'Healthcare', value: 'Healthcare' },
  { label: 'Retail', value: 'Retail' },
  { label: 'Insurance', value: 'Insurance' },
  { label: 'Technology', value: 'Technology' },
  { label: 'Manufacturing', value: 'Manufacturing' },
];

const STATUS_OPTIONS: SelectOption[] = [
  { label: 'Active', value: 'active' },
  { label: 'Inactive', value: 'inactive' },
  { label: 'Pending', value: 'pending' },
];

/** Form body meant to be projected into `<app-modal>` (see ClientsListComponent) — not a routed page. */
@Component({
  selector: 'app-new-client',
  standalone: true,
  imports: [ReactiveFormsModule, ButtonComponent, InputComponent, SelectComponent],
  templateUrl: './new-client.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewClientComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly clientService = inject(ClientService);
  private readonly toastService = inject(ToastService);

  readonly created = output<void>();
  readonly cancelled = output<void>();

  readonly industryOptions = INDUSTRY_OPTIONS;
  readonly statusOptions = STATUS_OPTIONS;

  readonly form = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required]],
    contactName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required]],
    industry: ['', [Validators.required]],
    status: ['active', [Validators.required]],
  });

  fieldError(controlName: keyof typeof this.form.controls): string | undefined {
    const control = this.form.controls[controlName];
    if (!control.touched || !control.errors) {
      return undefined;
    }
    if (control.errors['required']) {
      return 'This field is required.';
    }
    if (control.errors['email']) {
      return 'Enter a valid email address.';
    }
    return undefined;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const client = this.clientService.add({
      name: value.name,
      contactName: value.contactName,
      email: value.email,
      phone: value.phone,
      industry: value.industry as ClientIndustry,
      status: value.status as ClientStatus,
    });

    this.toastService.success('Client added', `${client.name} was added successfully.`);
    this.created.emit();
  }
}
