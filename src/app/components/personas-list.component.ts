import { Component, Input, OnInit, OnChanges, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Persona } from '../models/persona.interface';
import { UsuarioService } from '../services/usuario.service';

@Component({
  selector: 'app-personas-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './personas-list.component.html',
  styleUrls: ['./personas-list.component.css']
})
export class PersonasListComponent implements OnInit, OnChanges {
  private readonly usuarioService = inject(UsuarioService);

  @Input() personas: Persona[] = [];
  personasFiltradas: Persona[] = [];
  filtro = '';
  nombreSeleccionado = '';
  edadSeleccionada: number | null = null;
  edadMaxima: number | null = null;

  nuevoCliente = {
    nombre: '',
    edad: null as number | null
  };
  mensajeCreacion = '';
  esError = false;

  ngOnInit(): void {
    this.cargarPersonas();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['personas'] && !changes['personas'].firstChange) {
      this.personasFiltradas = [...this.personas];
      this.consultarEdadMaxima();
    }
  }

  crearCliente(): void {
    if (!this.nuevoCliente.nombre.trim()) {
      this.mostrarMensaje('El nombre no puede estar vacío', true);
      return;
    }

    if (!this.nuevoCliente.edad || this.nuevoCliente.edad <= 0) {
      this.mostrarMensaje('La edad debe ser mayor que 0', true);
      return;
    }

    this.usuarioService.procesarUsuario({ 
      nombre: this.nuevoCliente.nombre, 
      edad: this.nuevoCliente.edad 
    }).subscribe({
      next: (resultado) => {
        this.mostrarMensaje('Cliente creado exitosamente', false);
        this.convertirHashMapAPersonas(resultado);
        this.consultarEdadMaxima();
        this.limpiarFormulario();
      },
      error: (error) => {
        const mensaje = error.error?.nombre || error.error?.edad || 'Error al crear cliente';
        this.mostrarMensaje(mensaje, true);
      }
    });
  }

  private cargarPersonas(): void {
    this.usuarioService.obtenerPersonasImpares().subscribe({
      next: (resultado) => {
        this.convertirHashMapAPersonas(resultado);
        this.consultarEdadMaxima();
      },
      error: (error) => console.error('Error al cargar personas:', error)
    });
  }

  private convertirHashMapAPersonas(resultado: { [nombre: string]: number }): void {
    this.personas = Object.entries(resultado).map(([nombre, edad]) => ({
      nombre,
      edad
    }));
    this.personasFiltradas = [...this.personas];
  }

  filtrar(): void {
    const texto = this.filtro.trim().toLowerCase();
    if (!texto) {
      this.personasFiltradas = [...this.personas];
    } else {
      this.personasFiltradas = this.personas.filter(p => 
        p.nombre.toLowerCase().includes(texto)
      );
    }
    this.consultarEdadMaxima();
  }

  seleccionarPersona(persona: Persona): void {
    this.nombreSeleccionado = persona.nombre;
    this.edadSeleccionada = persona.edad;
  }

  private consultarEdadMaxima(): void {
    this.usuarioService.obtenerEdadMaxima().subscribe({
      next: (edad: number) => this.edadMaxima = edad,
      error: (error) => console.error('Error al obtener edad máxima:', error)
    });
  }

  private limpiarFormulario(): void {
    this.nuevoCliente = { nombre: '', edad: null };
  }

  private mostrarMensaje(mensaje: string, error: boolean): void {
    this.mensajeCreacion = mensaje;
    this.esError = error;
    setTimeout(() => {
      this.mensajeCreacion = '';
    }, 3000);
  }
}