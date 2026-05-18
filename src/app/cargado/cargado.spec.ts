import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cargado } from './cargado';

describe('Cargado', () => {
  let component: Cargado;
  let fixture: ComponentFixture<Cargado>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cargado],
    }).compileComponents();

    fixture = TestBed.createComponent(Cargado);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
