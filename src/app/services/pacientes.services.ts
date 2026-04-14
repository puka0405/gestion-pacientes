import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, doc, addDoc, updateDoc, deleteDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Paciente } from '../models/paciente.model';

@Injectable({
  providedIn: 'root'
})
export class PacienteService {  // Asegúrate que el nombre de la clase sea PacienteService
  
  private firestore: Firestore = inject(Firestore);
  private pacientesCollection = collection(this.firestore, 'pacientes');

  // Método para obtener todos los pacientes
  getPacientes(): Observable<Paciente[]> {
    return collectionData(this.pacientesCollection, { idField: 'id' }) as Observable<Paciente[]>;
  }

  // Método para crear un paciente
  async crearPaciente(paciente: Paciente): Promise<void> {
    try {
      await addDoc(this.pacientesCollection, paciente);
    } catch (error) {
      console.error('Error en crearPaciente:', error);
      throw error;
    }
  }

  // Método para actualizar un paciente
  async actualizarPaciente(id: string, paciente: Partial<Paciente>): Promise<void> {
    try {
      const pacienteDoc = doc(this.firestore, `pacientes/${id}`);
      await updateDoc(pacienteDoc, paciente);
    } catch (error) {
      console.error('Error en actualizarPaciente:', error);
      throw error;
    }
  }

  // Método para eliminar un paciente
  async eliminarPaciente(id: string): Promise<void> {
    try {
      const pacienteDoc = doc(this.firestore, `pacientes/${id}`);
      await deleteDoc(pacienteDoc);
    } catch (error) {
      console.error('Error en eliminarPaciente:', error);
      throw error;
    }
  }
}