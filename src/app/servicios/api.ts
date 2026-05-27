import { Inject, Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Store } from '@ngrx/store';

import { API_URL } from '../tokens/api.token';

import { agregarElemento } from '../store/elementos.actions';

import { AppDB } from '../db/app-db';

@Injectable({
  providedIn: 'root'
})
export class Api {

  constructor(

    private http: HttpClient,

    private store: Store,

    private db: AppDB,

    @Inject(API_URL) private apiUrl: string

  ) {}

  agregarElemento(elemento: any) {

    this.http.post(
      `${this.apiUrl}/elementos`,
      elemento

    ).subscribe(async () => {

      this.store.dispatch(
        agregarElemento({ elemento })
      );

      await this.db.elementos.add(elemento);

      console.log('Guardado en API, Redux y Dexie');

    });

  }

}