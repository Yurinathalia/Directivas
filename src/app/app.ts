import { Component, ChangeDetectorRef } from '@angular/core';
import { Cargando } from './cargando/cargando';
import { Cargado } from './cargado/cargado';
import { Vacio } from './vacio/vacio';

type Estado = 'pendiente' | 'cargando' | 'exito';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Cargando, Cargado, Vacio],
  templateUrl: './app.html',
})
export class App {
  estado: Estado = 'pendiente';
  elementos: string[] = [];

  constructor(private cdr: ChangeDetectorRef) {}

  get textBoton(): string {
    return this.estado === 'exito' ? 'Borrar' : 'Cargar';
  }

  get botonDeshabilitado(): boolean {
    return this.estado === 'cargando';
  }

  manejarClick(): void {
    if (this.estado === 'exito') {
      this.borrar();
    } else if (this.estado === 'pendiente') {
      this.cargar();
    }
  }

  private cargar(): void {
    this.estado = 'cargando';
    this.cdr.detectChanges();

    setTimeout(() => {
      this.elementos = [
        'Angular',
        'TypeScript',
        'Java',
      ];
      this.estado = 'exito';
      this.cdr.detectChanges();
    }, 2000);
  }

  private borrar(): void {
    this.elementos = [];
    this.estado = 'pendiente';
    this.cdr.detectChanges();
  }
}