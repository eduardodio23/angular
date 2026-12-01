import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ClienteService } from '../../services/cliente.service';

@Component({
  selector: 'app-cadastrar',
  imports: [FormsModule],
  templateUrl: './cadastrar.html',
  styleUrl: './cadastrar.css',
})
export class Cadastrar {
  private clienteService = inject(ClienteService);

  // CAMPOS DO FORMULÁRIO
  nome = signal('')
  email = signal('')
  telefone = signal('')

  // MENSAGENS DE RETORNO
  mensagem = signal('')
  erro = signal('')

  // FUNÇÃO PARA CADASTRAR.
  cadastrarCliente(): void {
    this.mensagem.set('')
    this.erro.set('')

    const novoCliente = {
      nome: this.nome(),
      email: this.email(),
      telefone: this.telefone()
    }

    this.clienteService.cadastrar(novoCliente).subscribe({
      next: (cliente) => {
        this.nome.set('')
        this.email.set('')
        this.telefone.set('')
        this.mensagem.set(`Cliente ${cliente.nome} cadastrado com sucesso!`)
      },
      error: (erro) => {
        console.log('Erro ao cadastrar cliente:', erro)
        this.erro.set('Não foi possível cadastrar o cliente. Tente novamente.')
      }
    })
  }
  
}
