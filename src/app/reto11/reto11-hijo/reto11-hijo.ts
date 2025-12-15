import { Component, Input } from '@angular/core';
import { NIVELES } from '../../model/enumerados';

@Component({
  selector: 'app-reto11-hijo',
  imports: [],
  templateUrl: './reto11-hijo.html',
  styleUrl: './reto11-hijo.css',
})
export class Reto11Hijo {
  @Input()
  nivel!: NIVELES;
  /** Si no lo ponemos así no se vé */
  todosLosNiveles = NIVELES;

  ponNivel(n: NIVELES): void {
    this.nivel = n;
  }

  coincideConNivel(n: NIVELES): boolean {
    return this.nivel === n;
  }
}
