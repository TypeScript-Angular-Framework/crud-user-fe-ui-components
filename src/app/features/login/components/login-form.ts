// app/features/login/components/login-form.ts
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PrimaryButton } from '../../../shared/components/buttons/primary-button';
import { TextField } from '../../../shared/components/inputs/text-field';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [ReactiveFormsModule, TextField, PrimaryButton],
  templateUrl: './login-form.html',
  styleUrls: ['./login-form.scss']
})
export class LoginForm {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  submit() {
    if (this.form.valid) {
      console.log(this.form.value);
    }
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}