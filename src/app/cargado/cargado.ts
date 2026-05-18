import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-cargado',
  standalone: true,
  templateUrl: './cargado.html',
  styleUrl: './cargado.scss',
})
export class Cargado {
  @Input() elementos: string[] = [];
}