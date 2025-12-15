import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-reto12-hijo',
  imports: [],
  templateUrl: './reto12-hijo.html',
  styleUrl: './reto12-hijo.css',
})
export class Reto12Hijo {
  @Input()
  nombre!: string;
  @Input()
  calificacion!: number;
}
