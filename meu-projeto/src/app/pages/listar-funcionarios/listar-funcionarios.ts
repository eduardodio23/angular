import { Component, inject, OnInit, signal } from '@angular/core';
import { Funcionario } from '../../models/funcionario';
import { FuncionarioService } from '../../services/funcionario.service';

@Component({
  selector: 'app-listar-funcionarios',
  imports: [],
  templateUrl: './listar-funcionarios.html',
  styleUrl: './listar-funcionarios.css',
})
export class ListarFuncionarios implements OnInit {
  private funcionarioService = inject(FuncionarioService);

  funcionarios = signal<Funcionario[]>([]);
  carregando = signal(true);
  erro = signal('');

  ngOnInit(): void {
    this.funcionarioService.listar().subscribe({
      next: (dados) => {
        this.funcionarios.set(dados);
        this.carregando.set(false);
      },
      error: (erro) => {
        console.error('Erro ao buscar funcionarios:', erro);
        this.erro.set('Não foi possível carregar os funcionários.');
        this.carregando.set(false);
      },
    });
  }
}
