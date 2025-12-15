import { Routes } from '@angular/router';
import { Reto1 } from './reto1/reto1';
import { Reto2 } from './reto2/reto2';
import { Reto3 } from './reto3/reto3';
import { Reto4 } from './reto4/reto4';
import { Reto5 } from './reto5/reto5';
import { Reto6 } from './reto6/reto6';
import { Reto7 } from './reto7/reto7';
import { Reto8 } from './reto8/reto8';
import { Reto9 } from './reto9/reto9';
import { Retos } from './retos/retos';
import { Reto10 } from './reto10/reto10';
import { Reto11 } from './reto11/reto11';
import { Reto12 } from './reto12/reto12';
import { Reto13 } from './reto13/reto13';

export const routes: Routes = [
  { path: 'retos', component: Retos },
  { path: 'reto1', component: Reto1 },
  { path: 'reto2', component: Reto2 },
  { path: 'reto3', component: Reto3 },
  { path: 'reto4', component: Reto4 },
  { path: 'reto5', component: Reto5 },
  { path: 'reto6', component: Reto6 },
  { path: 'reto7', component: Reto7 },
  { path: 'reto8', component: Reto8 },
  { path: 'reto9', component: Reto9 },
  { path: 'reto10', component: Reto10 },
  { path: 'reto11', component: Reto11 },
  { path: 'reto12', component: Reto12 },
  { path: 'reto13', component: Reto13 },
  { path: '', redirectTo: 'retos', pathMatch: 'full' },
];
