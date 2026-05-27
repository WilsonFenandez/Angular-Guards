import { TestBed } from '@angular/core/testing';

import { LoggerAvanzado } from './logger-avanzado';

describe('LoggerAvanzado', () => {
  let service: LoggerAvanzado;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoggerAvanzado);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
