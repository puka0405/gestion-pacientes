import { TestBed } from '@angular/core/testing';

import { PacienteService } from './pacientes.services';

describe('Pacientes', () => {
  let service: PacienteService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PacienteService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
