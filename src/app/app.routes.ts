import { Routes } from '@angular/router';
import { Content } from './components/content/content';


export const routes: Routes = [
  { path: '', redirectTo: 'categories', pathMatch: 'full' },
  { path: 'categories', component: Content },
  { path: '**', redirectTo: 'categories' }
];
