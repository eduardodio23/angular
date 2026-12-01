import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Cliente } from '../models/cliente';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private api = inject(HttpClient)
  private apiUrl = 'http://localhost:3001/clientes'

  //GET /clientes -> Listar todos os clientes
  listar(): Observable<Cliente[]> {
    return this.api.get<Cliente[]>(this.apiUrl)
  }

  //POST /clientes -> Cadastrar um novo cliente
  cadastrar(cliente: Cliente): Observable<Cliente> {
    return this.api.post<Cliente>(this.apiUrl, cliente)
  }
}
