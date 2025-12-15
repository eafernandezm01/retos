import { Component } from '@angular/core';
import { RETO_1_2_ENUM } from '../model/enumerados';

@Component({
  selector: 'app-reto1',
  imports: [],
  templateUrl: './reto1.html',
  styleUrl: './reto1.css',
})
export class Reto1 {

  cadena:string = 'Esto es una cadena';
  numero:number = 666;
  hoy: Date = new Date();
  enumerado: RETO_1_2_ENUM = RETO_1_2_ENUM.DAM;
}
