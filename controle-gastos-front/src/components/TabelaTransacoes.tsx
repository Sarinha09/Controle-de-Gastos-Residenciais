//Componente que lista o histórico completo de movimentações. 
//Renderiza uma tabela com as despesas

import type { Transacao } from '../types/types';
interface Props {
  transacoes: Transacao[];
}



export default function TabelaTransacoes({ transacoes }: Props) {
  return (
    <div className="card">
      <h2>Extrato de Transações</h2>
      {transacoes.length === 0 ? (
        <p>Nenhuma transação cadastrada ainda.</p>
      ) : (
        <table className="tabela">
          <thead>
            <tr>
              <th>ID</th>
              <th>Pessoa</th>
              <th>Descrição</th>
              <th>Tipo</th>
              <th>Valor</th>
            </tr>
          </thead>
          <tbody>
            {transacoes.map(t => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.pessoa?.nome}</td>
                <td>{t.descricao}</td>
                <td>
                  <span className={t.tipo === 'Receita' ? 'badge-receita' : 'badge-despesa'}>
                    {t.tipo}
                  </span>
                </td>
                <td className={t.tipo === 'Receita' ? 'text-green' : 'text-red'}>
                  R$ {t.valor.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}