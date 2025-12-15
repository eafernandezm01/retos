import { Component } from '@angular/core';
import { NIVELES } from '../model/enumerados';

@Component({
  selector: 'app-reto6',
  imports: [],
  templateUrl: './reto6.html',
  styleUrl: './reto6.css',
})
export class Reto6 {
  nivel: NIVELES = NIVELES.media;
  /** Si no lo ponemos así no se vé */
  todosLosNiveles = NIVELES;

  ponNivel(n: NIVELES): void {
    this.nivel = n;
  }

  coincideConNivel(n: NIVELES): boolean {
    return this.nivel === n;
  }
}
