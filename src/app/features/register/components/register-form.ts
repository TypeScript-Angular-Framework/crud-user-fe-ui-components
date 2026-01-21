import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PrimaryButton } from '../../../shared/components/buttons/primary-button';
import { TextField } from '../../../shared/components/inputs/text-field';
import { DateField } from '../../../shared/components/inputs/date-field';
import { AvatarUpload } from '../../../shared/components/inputs/avatar-upload';

@Component({
  selector: 'app-register-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TextField,
    DateField,
    AvatarUpload,
    PrimaryButton
  ],
  templateUrl: './register-form.html',
  styleUrls: ['./register-form.scss']
})
export class RegisterForm {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  form = this.fb.group({
    avatar: [null],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    birthDate: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  submit() {
    if (this.form.valid) {
      console.log(this.form.value);
      // Aquí implementarás la lógica de registro
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}