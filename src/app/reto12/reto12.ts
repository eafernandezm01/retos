import { Component } from '@angular/core';
import { Reto12Hijo } from "./reto12-hijo/reto12-hijo";

@Component({
  selector: 'app-reto12',
  imports: [Reto12Hijo],
  templateUrl: './reto12.html',
  styleUrl: './reto12.css',
})
export class Reto12 {

  nombre: string = 'Alumno';
  calificacion: number = 6;
}
