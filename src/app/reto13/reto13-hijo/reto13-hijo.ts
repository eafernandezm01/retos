import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-reto13-hijo',
  imports: [],
  templateUrl: './reto13-hijo.html',
  styleUrl: './reto13-hijo.css',
})
export class Reto13Hijo {
  @Input()
  nombre!: string;
  @Input()
  calificaciones!: number[];

  @Output()
  onAprobarTodas = new EventEmitter<boolean>();

  getCalificacionesSuspensas(): number[] {
    let calificacionesSuspensas: number[] = [];
    for (let calif of this.calificaciones) {
      if (calif < 5) calificacionesSuspensas.push(calif);
    }
    return calificacionesSuspensas;
  }

  getCalificacionesAprobadas(): number[] {
    let calificacionesAprobadas: number[] = [];
    for (let calif of this.calificaciones) {
      if (calif >= 5) calificacionesAprobadas.push(calif);
    }
    return calificacionesAprobadas;
  }

  aprobar():void{
    this.onAprobarTodas.emit (true);
  }

  usoIA():void{
    this.onAprobarTodas.emit (false);
  }
}
