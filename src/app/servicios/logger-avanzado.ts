import { Injectable } from '@angular/core';

import { Logger } from './logger';

@Injectable({
  providedIn: 'root'
})
export class LoggerAvanzado extends Logger {

  override log(mensaje: string) {

    console.log('Logger avanzado:', mensaje);
  }

}