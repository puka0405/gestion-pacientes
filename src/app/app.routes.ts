import { Routes } from '@angular/router';
import { PacientesComponent } from './components/pacientes/pacientes.components'; // CORREGIDO: PacientesComponent

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'pacientes',
    component: PacientesComponent // CORREGIDO: PacientesComponent
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];