import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  logueado = false;

  login() {
    this.logueado = true;
  }

  estaLogueado() {
    return this.logueado;
  }

}