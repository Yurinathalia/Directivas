import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Vacio } from './vacio';

describe('Vacio', () => {
  let component: Vacio;
  let fixture: ComponentFixture<Vacio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vacio],
    }).compileComponents();

    fixture = TestBed.createComponent(Vacio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
