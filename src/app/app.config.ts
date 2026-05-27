import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { elementosReducer } from './store/elementos.reducer';
import { API_URL } from './tokens/api.token';
import { Logger } from './servicios/logger';
import { LoggerAvanzado } from './servicios/logger-avanzado';
import { AppDB } from './db/app-db';

export const appConfig: ApplicationConfig = {

  providers: [

    provideRouter(routes),

    provideHttpClient(),

    provideStore({
      elementos: elementosReducer
    }),

    AppDB,

    {
      provide: API_URL,
      useValue: 'http://localhost:3000'
    },

    {
      provide: Logger,
      useClass: LoggerAvanzado
    },

    {
      provide: LoggerAvanzado,
      useExisting: Logger
    }

  ]

};