import { Component } from '@angular/core';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-retos',
  imports: [],
  templateUrl: './retos.html',
  styleUrl: './retos.css',
})
export class Retos {

 //Route permite la navegación entre páginas.
 constructor(protected router: Router){}

 navegaA (num: number){
  this.router.navigate ([`reto${num}`]);
 }
}
