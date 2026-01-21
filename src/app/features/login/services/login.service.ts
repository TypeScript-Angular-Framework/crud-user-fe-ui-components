import { Injectable } from '@angular/core';
import { LoginRequest } from '../models/login.model';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  login(data: LoginRequest) {
    // llamada HTTP aquí
    console.log('Login', data);
  }
}