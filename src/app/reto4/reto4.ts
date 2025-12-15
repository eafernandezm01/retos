import { Component } from '@angular/core';

@Component({
  selector: 'app-reto4',
  imports: [],
  templateUrl: './reto4.html',
  styleUrl: './reto4.css',
})
export class Reto4 {
  getClaseComparaNumeros(n1: number, n2: number): string {
    if (n1 === n2) return 'verde';
    return 'rojo';
  }
}
