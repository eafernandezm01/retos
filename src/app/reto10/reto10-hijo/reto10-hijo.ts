import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-reto10-hijo',
  imports: [],
  templateUrl: './reto10-hijo.html',
  styleUrl: './reto10-hijo.css',
})
export class Reto10Hijo {
  @Input()
  nombrePersona!: string;

  @Input()
  color!: string;

  @Input()
  edad!: number;
}
