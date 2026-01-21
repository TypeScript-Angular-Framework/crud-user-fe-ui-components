import { Routes } from '@angular/router';
import { LoginPage } from './features/login/pages/login-page';
import { RegisterPage } from './features/register/pages/register-page';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginPage },
  { path: 'register', component: RegisterPage },
];