import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { PacienteService } from '../../services/pacientes.services';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { Paciente } from '../../models/paciente.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-pacientes',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './pacientes.components.html',
  styleUrls: ['./pacientes.components.css'],
})
export class PacientesComponent implements OnInit {
  pacienteForm: FormGroup;
  pacientes: Paciente[] = [];
  editingId: string | null = null;
  user$!: Observable<any>;
  mensaje: string = '';
  tipoMensaje: 'exito' | 'error' | '' = '';

  // Regex para validar solo letras y espacios
  readonly soloLetrasRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

  constructor(
    private fb: FormBuilder,
    private pacientesService: PacienteService,
    private authService: AuthService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.pacienteForm = this.fb.group({
      nombre: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(80),
          Validators.pattern(this.soloLetrasRegex),
        ],
      ],
      apellidos: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(200),
          Validators.pattern(this.soloLetrasRegex),
        ],
      ],
      fechaNacimiento: ['', Validators.required],
      domicilio: ['', Validators.required],
      correoElectronico: ['', [Validators.required, Validators.email]],
    });
  }

  ngOnInit() {
    this.user$ = this.authService.user$;
    this.loadPacientes();
  }

  // Mostrar mensajes (solo en navegador)
  mostrarMensaje(texto: string, tipo: 'exito' | 'error') {
    this.mensaje = texto;
    this.tipoMensaje = tipo;
    
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.mensaje = '';
        this.tipoMensaje = '';
      }, 3000);
    }
  }

  loadPacientes() {
    this.pacientesService.getPacientes().subscribe({
      next: (data) => {
        this.pacientes = data;
      },
      error: (error) => {
        console.error('Error al cargar pacientes:', error);
        this.mostrarMensaje('Error al cargar la lista de pacientes', 'error');
      },
    });
  }

  onSubmit() {
    if (this.pacienteForm.valid) {
      const paciente: Paciente = {
        ...this.pacienteForm.value,
        fechaNacimiento: new Date(this.pacienteForm.value.fechaNacimiento),
      }; 
     
      if (this.editingId) {
        this.updatePaciente(paciente);
      } else {
        this.addPaciente(paciente);
      }
    } else {
      this.markFormGroupTouched(this.pacienteForm);
      this.mostrarMensaje('Por favor, completa todos los campos correctamente', 'error');
    }
  }

  addPaciente(paciente: Paciente) {
    this.pacientesService
      .crearPaciente(paciente)
      .then(() => {
        this.mostrarMensaje('✅ Paciente agregado exitosamente', 'exito');
        this.resetForm();
        this.loadPacientes();
      })
      .catch((error) => {
        console.error('Error al agregar paciente:', error);
        this.mostrarMensaje('❌ Error al agregar el paciente', 'error');
      });
  }

  updatePaciente(paciente: Paciente) {
    if (this.editingId) {
      this.pacientesService
        .actualizarPaciente(this.editingId, paciente)
        .then(() => {
          this.mostrarMensaje('✅ Paciente actualizado exitosamente', 'exito');
          this.resetForm();
          this.editingId = null;
          this.loadPacientes();
        })
        .catch((error) => {
          console.error('Error al actualizar paciente:', error);
          this.mostrarMensaje('❌ Error al actualizar el paciente', 'error');
        });
    }
  }

  editPaciente(paciente: Paciente) {
    this.editingId = paciente.id || null;
    const fechaFormateada = this.formatDateForInput(paciente.fechaNacimiento);

    this.pacienteForm.patchValue({
      nombre: paciente.nombre,
      apellidos: paciente.apellidos,
      fechaNacimiento: fechaFormateada,
      domicilio: paciente.domicilio,
      correoElectronico: paciente.correoElectronico,
    });

    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  deletePaciente(id: string | undefined) {
    if (!id) return;

    // Crear una confirmación personalizada
    if (isPlatformBrowser(this.platformId)) {
      if (confirm('¿Estás seguro de eliminar este paciente?')) {
        this.ejecutarEliminacion(id);
      }
    } else {
      // En servidor, asumimos que sí para SSR
      this.ejecutarEliminacion(id);
    }
  }

  private ejecutarEliminacion(id: string) {
    this.pacientesService
      .eliminarPaciente(id)
      .then(() => {
        this.mostrarMensaje('✅ Paciente eliminado exitosamente', 'exito');
        this.loadPacientes();
      })
      .catch((error) => {
        console.error('Error al eliminar paciente:', error);
        this.mostrarMensaje('❌ Error al eliminar el paciente', 'error');
      });
  }

  resetForm() {
    this.pacienteForm.reset();
    this.editingId = null;
  }

  formatDateForInput(date: any): string {
    if (!date) return '';
    
    if (date instanceof Date) {
      return date.toISOString().split('T')[0];
    }
    
    if (date?.toDate) {
      return date.toDate().toISOString().split('T')[0];
    }
    
    if (typeof date === 'string') {
      return date.split('T')[0];
    }
    
    return '';
  }

  markFormGroupTouched(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach((key) => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  logout() {
    this.authService.logout().then(() => {
      if (isPlatformBrowser(this.platformId)) {
        this.router.navigate(['/login']);
      }
    });
  }

  // Función de validación de email
  isValidEmail(email: string): boolean {
    if (!email) return false;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  }
}