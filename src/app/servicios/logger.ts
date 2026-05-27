import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Logger {

  log(mensaje: string) {

    console.log('Logger normal:', mensaje);
  }

}