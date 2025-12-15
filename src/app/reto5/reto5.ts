import { Component } from '@angular/core';

@Component({
  selector: 'app-reto5',
  imports: [],
  templateUrl: './reto5.html',
  styleUrl: './reto5.css',
})
export class Reto5 {

  carta!: string;

  setCarta (cartaPasada: string): void{
    this.carta = cartaPasada;
  }

  coincideCon (cartaPasada: string): boolean{
    return this.carta === cartaPasada;
  }
}
