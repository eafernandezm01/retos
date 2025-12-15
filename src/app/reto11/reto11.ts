import { Component } from '@angular/core';
import { Reto11Hijo } from './reto11-hijo/reto11-hijo';
import { NIVELES } from '../model/enumerados';

@Component({
  selector: 'app-reto11',
  imports: [Reto11Hijo],
  templateUrl: './reto11.html',
  styleUrl: './reto11.css',
})
export class Reto11 {
  nivelReto11: NIVELES = NIVELES.media;
  /** Si no lo ponemos así no se vé */
  todosLosNiveles = NIVELES;
}
