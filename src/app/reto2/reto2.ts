import { Component } from '@angular/core';
import { RETO_1_2_ENUM } from '../model/enumerados';

@Component({
  selector: 'app-reto2',
  imports: [],
  templateUrl: './reto2.html',
  styleUrl: './reto2.css',
})
export class Reto2 {
  getCadenaCaracteres(): string {
    return 'Esto es una cadena devuelta por una función';
  }
  getNumero(): number {
    return Number((Math.random() * 10).toFixed());
  }

  getFecha(): Date {
    return new Date();
  }
  getEnumerado() {
    return RETO_1_2_ENUM.DAW;
  }
}
