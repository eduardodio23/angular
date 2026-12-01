import { Component, inject, signal } from '@angular/core';
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../../models/cliente';

@Component({
  selector: 'app-clientes',
  imports: [],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css',
})
export class Clientes {
  private clienteService = inject(ClienteService)

  clientes = signal<Cliente[]>([])

  ngOnInit(): void {
    this.clienteService.listar().subscribe({
      next: (dados) => this.clientes.set(dados),
      error: (erro) => console.error('Erro ao buscar clientes:', erro)
    })
  }
}
