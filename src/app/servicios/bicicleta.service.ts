import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BicicletaService {

  private apiUrl = 'https://backend-registroformulario.onrender.com/api-backend-prueba';

  constructor(private http: HttpClient) {}

  registrarBicicleta(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/bicicleta/registrar`, data);
  }

  listarBicicletas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/bicicleta/listar`);
  }

  crearEstudiante(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/estudiante/registrar`, data);
  }
}
