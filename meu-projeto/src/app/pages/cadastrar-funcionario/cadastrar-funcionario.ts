import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Funcionario } from '../../models/funcionario';
import { FuncionarioService } from '../../services/funcionario.service';

@Component({
  selector: 'app-cadastrar-funcionario',
  imports: [FormsModule],
  templateUrl: './cadastrar-funcionario.html',
  styleUrl: './cadastrar-funcionario.css',
})
export class CadastrarFuncionario {
  private funcionarioService = inject(FuncionarioService);

  nome = signal('');
  email = signal('');
  cpf = signal('');
  setor = signal('');
  cargo = signal('');
  endereco = signal('');

  mensagem = signal('');
  erro = signal('');
  salvando = signal(false);

  cadastrarFuncionario(): void {
    this.mensagem.set('');
    this.erro.set('');

    const nome = this.nome().trim();
    const email = this.email().trim();
    const cpf = this.cpf().trim();
    const setor = this.setor().trim();
    const cargo = this.cargo().trim();
    const endereco = this.endereco().trim();

    if (!nome || !email || !cpf || !setor || !cargo || !endereco) {
      this.erro.set('Preencha todos os campos antes de cadastrar.');
      return;
    }

    const novoFuncionario: Funcionario = {
      nome,
      email,
      cpf,
      setor,
      cargo,
      endereco,
    };

    this.salvando.set(true);
    this.funcionarioService.cadastrar(novoFuncionario).subscribe({
      next: (funcionario) => {
        this.salvando.set(false);
        this.nome.set('');
        this.email.set('');
        this.cpf.set('');
        this.setor.set('');
        this.cargo.set('');
        this.endereco.set('');
        this.mensagem.set(`Funcionário ${funcionario.nome} cadastrado com sucesso!`);
      },
      error: (erro) => {
        this.salvando.set(false);
        console.error('Erro ao cadastrar funcionário:', erro);
        this.erro.set('Não foi possível cadastrar o funcionário. Tente novamente.');
      },
    });
  }
}
