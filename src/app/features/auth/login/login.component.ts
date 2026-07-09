import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../../core/auth/auth.service';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { CardComponent } from '../../../shared/components/card/card.component';
import { CheckboxComponent } from '../../../shared/components/checkbox/checkbox.component';
import { InputComponent } from '../../../shared/components/input/input.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, ButtonComponent, CardComponent, CheckboxComponent, InputComponent],
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  readonly submitting = signal(false);
  readonly loginError = signal<string | undefined>(undefined);

  readonly form = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    rememberMe: [false],
  });

  get emailError(): string | undefined {
    return this.fieldError('email', {
      required: 'Email is required.',
      email: 'Enter a valid email address.',
    });
  }

  get passwordError(): string | undefined {
    return this.fieldError('password', {
      required: 'Password is required.',
      minlength: 'Password must be at least 8 characters.',
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.loginError.set(undefined);

    const { email, password } = this.form.getRawValue();

    this.authService
      .login({ email, password })
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: () => {
          const redirectTo =
            this.activatedRoute.snapshot.queryParamMap.get('redirectTo') ?? '/dashboard';
          void this.router.navigateByUrl(redirectTo);
        },
        error: () => {
          this.loginError.set('Invalid email or password.');
        },
      });
  }

  private fieldError(
    controlName: 'email' | 'password',
    messages: Record<string, string>,
  ): string | undefined {
    const control = this.form.controls[controlName];
    if (!control.touched || !control.errors) {
      return undefined;
    }
    const errorKey = Object.keys(control.errors).find((key) => key in messages);
    return errorKey ? messages[errorKey] : undefined;
  }
}
