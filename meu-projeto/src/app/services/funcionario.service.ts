import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Funcionario } from '../models/funcionario';

@Injectable({
  providedIn: 'root',
})
export class FuncionarioService {
  private api = inject(HttpClient);
  private apiUrl = 'http://localhost:3001/funcionarios';

  listar(): Observable<Funcionario[]> {
    return this.api.get<Funcionario[]>(this.apiUrl);
  }

  cadastrar(funcionario: Funcionario): Observable<Funcionario> {
    return this.api.post<Funcionario>(this.apiUrl, funcionario);
  }
}
