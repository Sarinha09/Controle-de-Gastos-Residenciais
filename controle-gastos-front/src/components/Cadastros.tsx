//Este componente é responsável por renderizar os formularios da entrada dos dados.
//Gerencia a criação de novas pessoas, o registro de novas transações e a listagem/exclusão das pessoas que estao cadastradas.

import { useState } from 'react';
import type { Pessoa } from '../types/types';

interface Props {
  pessoas: Pessoa[];
  onCriarPessoa: (nome: string, idade: number) => void;
  onDeletarPessoa: (id: number) => void;
  onCriarTransacao: (descricao: string, valor: number, tipo: string, pessoaId: number) => void;
}


export default function Cadastros({ pessoas, onCriarPessoa, onDeletarPessoa, onCriarTransacao }: Props) {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [tipo, setTipo] = useState('Despesa');
  const [pessoaId, setPessoaId] = useState('');

  const handlePessoaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCriarPessoa(nome, Number(idade));
    setNome(''); setIdade('');
  };

  const handleTransacaoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCriarTransacao(descricao, Number(valor), tipo, Number(pessoaId));
    setDescricao(''); setValor('');
  };

  return (
    <div className="formularios-container">
      <div className="card">
        <h2>Adicionar Pessoa</h2>
        <form onSubmit={handlePessoaSubmit} className="form-flex">
          <input placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} required />
          <input type="number" placeholder="Idade" value={idade} onChange={e => setIdade(e.target.value)} required />
          <button type="submit" className="btn-primary">Cadastrar</button>
        </form>

        <ul className="lista-pessoas">
          {pessoas.map(p => (
            <li key={p.id}>
              {p.nome} ({p.idade} anos) 
              <button onClick={() => onDeletarPessoa(p.id)} className="btn-danger">Deletar</button>
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h2>Adicionar Transação</h2>
        <form onSubmit={handleTransacaoSubmit} className="form-flex">
          <select value={pessoaId} onChange={e => setPessoaId(e.target.value)} required>
            <option value="">Selecionar Pessoa</option>
            {pessoas.map(p => (
              <option key={p.id} value={p.id}>{p.nome}</option>
            ))}
          </select>
          <input placeholder="Descrição" value={descricao} onChange={e => setDescricao(e.target.value)} required />
          <input type="number" step="0.01" placeholder="Valor" value={valor} onChange={e => setValor(e.target.value)} required />
          <select value={tipo} onChange={e => setTipo(e.target.value)}>
            <option value="Despesa">Despesa</option>
            <option value="Receita">Receita</option>
          </select>
          <button type="submit" className="btn-primary">Registrar</button>
        </form>
      </div>
    </div>
  );
}