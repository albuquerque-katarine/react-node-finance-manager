# Gerenciamento de Finanças

![Gerenciador de Finanças](./banner.png)

Aplicação web de gerenciamento financeiro desenvolvida com **Node.js, Express, React.js e MySQL**.

O projeto permite cadastrar, consultar, atualizar e excluir receitas e despesas, além de organizar as movimentações financeiras por categorias, por meio de uma API REST integrada a uma interface desenvolvida em React.


## Tecnologias utilizadas

### Backend
- Node.js
- Express
- MySQL
- mysql2
- CORS
- dotenv
- Jest
- Supertest
- Swagger

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Context API
- Fetch API

## Funcionalidades

- Listar todas as movimentações financeiras.
- Cadastrar novas receitas e despesas.
- Consultar uma movimentação pelo ID.
- Pesquisar movimentações por categoria e descrição.
- Atualizar informações de uma movimentação financeira.
- Organizar movimentações por categorias.
- Excluir receitas e despesas.
- Integrar frontend com backend através de API REST.

## Estrutura do projeto

```text
gerenciador-financeiro/
│
├── backend/
│   ├── src/
│   └── README.md
│
├── frontend/
│   ├── src/
│   └── README.md
│
└── README.md
```

## Banco de dados

O projeto utiliza MySQL com o banco de dados `finance_manager`.

Tabela principal: `finances`.

Os dados armazenados incluem:
- ID da finança.
- Descrição.
- Value.
- Category.
- Type.
- Data de criação.
- Data de atualização.

## Como executar o projeto

É necessário ter Node.js, npm e MySQL instalados.

**1. Clonar o repositório**

```bash
git clone git@github.com:albuquerque-katarine/react-node-finance-manager.git
```

**2. Executar o backend**

```bash
cd backend
npm install
npm start
```

**3. Executar o frontend**

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

**4. Acessar a aplicação**

Abra o endereço disponibilizado pelo Vite no terminal.

Backend:
`http://localhost:3000`

Documentação da API:
`http://localhost:3000/api-docs`

## Documentação

- [Documentação do Backend](backend/README.md)
- [Documentação do Frontend](frontend/README.md)

## Objetivo

Projeto desenvolvido para praticar e demonstrar conhecimentos em desenvolvimento Full Stack, construção de APIs REST, integração com banco de dados relacional e desenvolvimento de interfaces com React.js.