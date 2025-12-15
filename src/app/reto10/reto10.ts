import { Component } from '@angular/core';
import { Reto10Hijo } from "./reto10-hijo/reto10-hijo";

@Component({
  selector: 'app-reto10',
  imports: [Reto10Hijo],
  templateUrl: './reto10.html',
  styleUrl: './reto10.css',
})
export class Reto10 {

  nom: string = 'Alumno Apellido1 Apellido2';
  color: string = 'Azul';
  edad: number = 24;
}
