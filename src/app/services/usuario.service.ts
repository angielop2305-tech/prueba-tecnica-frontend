import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface UsuarioRequest {
  nombre: string;
  edad: number;
}

export interface PersonasImpares {
  [nombre: string]: number;
}

@Injectable({
  providedIn: 'root'
})

export class UsuarioService {
  private readonly apiUrl = 'http://localhost:8080/usuarios';

  constructor(private readonly http: HttpClient) {}

  obtenerPersonasImpares(): Observable<PersonasImpares> {
    return this.http.get<PersonasImpares>(this.apiUrl);
  }

  obtenerEdadMaxima(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/edad-maxima`);
  }

  procesarUsuario(usuario: UsuarioRequest): Observable<PersonasImpares> {
    return this.http.post<PersonasImpares>(this.apiUrl, usuario);
  }
}
