import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PacientesComponent } from './components/pacientes/pacientes.components';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PacientesComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'gestion-pacientes';
}