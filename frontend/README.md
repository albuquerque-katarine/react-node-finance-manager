# Frontend - Gerenciamento de Finanças

Interface web desenvolvida com **React.js e Vite**, responsável pela interação do usuário com o sistema de gerenciamento de finanças.

A aplicação consome a API REST desenvolvida em Node.js para realizar as operações de gerenciamento.

## Tecnologias utilizadas

- React.js
- Vite
- JavaScript
- CSS
- Context API
- Fetch API

## Estrutura do projeto

```text
frontend/
│
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx
│   │   ├── ErrorFinance.jsx
│   │   ├── FormFinance.jsx
│   │   ├── Header.jsx
│   │   ├── ItemFinance.jsx
│   │   └── SearchFinance.jsx
│   │
│   ├── context/
│   │   ├── FinanceContext.jsx
│   │   └── TransactionContext.jsx
│   │
│   ├── services/
│   │   └── FinanceService.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── public/
│
├── index.html
├── package.json
└── README.md
```

## Instalação

Dentro da pasta frontend, execute:

```bash
npm install
```

## Executar a aplicação

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O Vite disponibilizará o endereço local no terminal.

## Integração com a API

A aplicação realiza requisições HTTP para o backend.

Endereço da API:

`http://localhost:3000/api/finances`

Operações disponíveis:

- GET: consultar finances.
- POST: cadastrar finances.
- PUT: atualizar finances.
- DELETE: excluir finances.

**Importante:** o backend precisa estar em execução para que a aplicação consiga acessar os dados.

## Gerenciamento de estado

A aplicação utiliza Context API para compartilhar e gerenciar os dados das tarefas entre os componentes.

O `FinanceContext.jsx` centraliza o estado e disponibiliza as operações:

- getFinances
- createFinance
- updateFinance
- deleteFinance

## Serviços

O arquivo `FinanceService.js` centraliza as chamadas à API, separando a comunicação com o backend da lógica dos componentes React.

## Componentes

A pasta `components` organiza os elementos reutilizáveis da interface, responsáveis pela apresentação e interação com as finanças.

## Estilização

A aplicação utiliza CSS para estilização dos componentes.

- `index.css`: estilos globais.
- `App.css`: estilos principais da aplicação.

## Objetivo

Desenvolver uma interface utilizando React.js, componentes reutilizáveis, gerenciamento de estado com Context API e integração com uma API REST desenvolvida em Node.js.