import { Component } from '@angular/core';

@Component({
  selector: 'app-reto8',
  imports: [],
  templateUrl: './reto8.html',
  styleUrl: './reto8.css',
})
export class Reto8 {
  num: number = 1;

  anterior(): void {
    if (this.num === 1) {
      this.num = 7;
    } else {
      this.num -= 1;
    }
  }

  siguiente(): void {
    if (this.num === 7) {
      this.num = 1;
    } else {
      this.num += 1;
    }
  }
}
