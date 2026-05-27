import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { Auth } from '../../servicios/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  ingresar() {

    this.auth.login();

    this.router.navigate(['/dashboard']);
  }

}