import { createReducer, on } from '@ngrx/store';

import { agregarElemento } from './elementos.actions';

export interface EstadoElementos {
  elementos: any[];
}

export const estadoInicial: EstadoElementos = {
  elementos: []
};

export const elementosReducer = createReducer(

  estadoInicial,

  on(agregarElemento, (state, { elemento }) => ({

    ...state,

    elementos: [
      ...state.elementos,
      elemento
    ]

  }))

);