//Componente para exibição de dados
//Renderiza os cards com o saldo de cada membro e o quadro geral

import type { ResumoPessoa, ResumoGeral } from '../types/types';

interface Props {
  resumoPessoas: ResumoPessoa[];
  totalGeral: ResumoGeral | null;
}

export default function PainelResumo({ resumoPessoas, totalGeral }: Props) {
  return (
    <div className="card fundo-cinza">
      <h2>Consulta de Totais</h2>
      
      <div className="grid-pessoas">
        {resumoPessoas.map((resumo, index) => (
          <div key={index} className="card-pessoa">
            <strong>{resumo.nome}</strong>
            <p>Receitas: <span className="text-green">R$ {resumo.totalReceitas.toFixed(2)}</span></p>
            <p>Despesas: <span className="text-red">R$ {resumo.totalDespesas.toFixed(2)}</span></p>
            <p>Saldo: <strong>R$ {resumo.saldo.toFixed(2)}</strong></p>
          </div>
        ))}
      </div>

      {totalGeral && (
        <div className="card-total">
          <h3>Total Geral</h3>
          <p className="text-green">Receitas Totais: R$ {totalGeral.receitas.toFixed(2)}</p>
          <p className="text-red">Despesas Totais: R$ {totalGeral.despesas.toFixed(2)}</p>
          <h2 style={{ margin: '10px 0 0 0' }}>Saldo Liquido: R$ {totalGeral.saldoLiquido.toFixed(2)}</h2>
        </div>
      )}
    </div>
  );
}