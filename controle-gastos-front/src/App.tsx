import { useState, useEffect } from 'react';
import axios from 'axios';
import type { Pessoa, Transacao, ResumoPessoa, ResumoGeral } from './types/types'; 
import TabelaTransacoes from './components/TabelaTransacoes';
import PainelResumo from './components/PainelResumo';
import Cadastros from './components/Cadastros';
import './index.css';

const api = axios.create({ baseURL: 'http://localhost:5212/api' });

export default function App() {
  // Estados para armazenar os dados que vem da API
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [resumoPessoas, setResumoPessoas] = useState<ResumoPessoa[]>([]);
  const [totalGeral, setTotalGeral] = useState<ResumoGeral | null>(null);

  // Função sincronizar o front-end com o estado atual da API
  const carregarDados = async () => {
    try {
      const resPessoas = await api.get('/pessoas');
      setPessoas(resPessoas.data);

      const resTransacoes = await api.get('/transacoes');
      setTransacoes(resTransacoes.data);

      const resTotais = await api.get('/pessoas/totais');
      setResumoPessoas(resTotais.data.pessoas);
      setTotalGeral(resTotais.data.totalGeral);
    } catch (error) {
      console.error("Erro ao carregar dados", error);
    }
  };

  useEffect(() => { carregarDados(); }, []);

  const criarPessoa = async (nome: string, idade: number) => {
    await api.post('/pessoas', { nome, idade });
    carregarDados();
  };

  const deletarPessoa = async (id: number) => {
    await api.delete(`/pessoas/${id}`);
    carregarDados();
  };

  const criarTransacao = async (descricao: string, valor: number, tipo: string, pessoaId: number) => {
    try {
      await api.post('/transacoes', { descricao, valor, tipo, pessoaId });
      carregarDados();
    } catch (error: any) {
      alert(error.response?.data || "Erro ao cadastrar transação");
    }
  };

  return (
    <div className="container">
      <h1 className="titulo-principal">Controle de Gastoss</h1>
      
      <div className="layout-grid">
        <div className="coluna-esquerda">
          <Cadastros 
            pessoas={pessoas} 
            onCriarPessoa={criarPessoa} 
            onDeletarPessoa={deletarPessoa} 
            onCriarTransacao={criarTransacao} 
          />
          <TabelaTransacoes transacoes={transacoes} />
        </div>
        
        <div className="coluna-direita">
          <PainelResumo resumoPessoas={resumoPessoas} totalGeral={totalGeral} />
        </div>
      </div>
    </div>
  );
}