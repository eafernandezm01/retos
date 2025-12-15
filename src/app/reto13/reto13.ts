import { Component } from '@angular/core';
import { Reto13Hijo } from './reto13-hijo/reto13-hijo';

@Component({
  selector: 'app-reto13',
  imports: [Reto13Hijo],
  templateUrl: './reto13.html',
  styleUrl: './reto13.css',
})
export class Reto13 {
  nombre: string = 'Alumno Apellido1 Apellido2';

  calificaciones: number[] = [10, 7, 4, 3, 9, 8];

  tratarAprobarTodas(aprobarTodas: boolean): void {
    for (let i = 0; i < this.calificaciones.length; i++) {
      if (!aprobarTodas) {
        this.calificaciones[i] = 0;
      } else {
        if (this.calificaciones[i] < 5) {
          this.calificaciones[i] = 5;
        }
      }
    }
  }
}
