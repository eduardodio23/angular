import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Clientes } from './pages/clientes/clientes';
import { Cadastrar } from './pages/cadastrar/cadastrar';
import { CadastrarFuncionario } from './pages/cadastrar-funcionario/cadastrar-funcionario';
import { ListarFuncionarios } from './pages/listar-funcionarios/listar-funcionarios';


export const routes: Routes = [
    {path: '', component: Home},
    {path: 'listar-clientes', component: Clientes},
    {path: 'cadastrar', component: Cadastrar},
    {path: 'listar-funcionarios', component: ListarFuncionarios},
    {path: 'cadastrar-funcionario', component: CadastrarFuncionario},
    {path: '**', redirectTo: ''}
];
