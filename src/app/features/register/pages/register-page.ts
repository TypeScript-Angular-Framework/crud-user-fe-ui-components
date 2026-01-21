import { Component } from '@angular/core';
import { RegisterForm } from '../components/register-form';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [RegisterForm],
  templateUrl: './register-page.html',
  styleUrls: ['./register-page.scss']
})
export class RegisterPage {}