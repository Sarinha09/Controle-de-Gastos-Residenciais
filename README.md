# Controle de Gastos Residenciais

Sistema para gerenciamento de pessoas e controle financeiro de gastos residenciais.
---

## Tecnologias Utilizadas

### Back-end (API)
* **Linguagem:** C#
* **Framework:** .NET 8 Web API
* **ORM:** Entity Framework Core
* **Banco de Dados:** SQLite (escolhido pela facilidade de rodar localmente)

### Front-end (Web)
* **Linguagem:** TypeScript
* **Biblioteca:** React
* **Requisições HTTP:** Axios
* **Estilização:** CSS

---

## Funcionalidades
- [x] Cadastro e exclusão de pessoas (com nome e idade).
- [x] Cadastro de transações (Receita ou Despesa) vinculadas a uma pessoa.
- [x] Regra: Menores de 18 anos não podem registrar receitas (apenas despesas).
- [x] Painel de Resumo: Mostra receitas, despesas e saldo de cada membro.
- [x] Total Geral: Calcula e exibe o saldo de todos os moradores juntos.

---

## Estrutura do Projeto

* **`ControleGastosApi/`**: Pasta contendo o back-end.
  * `Controllers/`: Lógica de roteamento e regras de negócio (`PessoasController`, `TransacoesController`).
  * `Models/`: Entidades do banco de dados (`Pessoa`, `Transacao`).
  * `Data/`: Configuração do Entity Framework (`AppDbContext`).
* **`controle-gastos-front/`**: Pasta contendo a aplicação React.
  * `src/components/`: Componentes visuais (`Cadastros`, `TabelaTransacoes`, `PainelResumo`).
  * `src/types/`: Interfaces TypeScript.
  * `src/App.tsx`: Componente raiz, gerenciador de estado principal e comunicação com Axios.

---

## Como Executar o Projeto Localmente

### Pré-requisitos
* [.NET 8 SDK](https://dotnet.microsoft.com/download)
* [Node.js](https://nodejs.org/)

### 1. Rodando o Back-end
Abra o terminal, navegue até a pasta da API e inicie o servidor:
```bash
cd ControleGastosApi
dotnet run