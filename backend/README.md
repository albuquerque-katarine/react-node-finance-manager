# Backend - API Gerenciamento de Finanças

API REST desenvolvida com **Node.js e Express**, integrada ao banco de dados MySQL.

Responsável pelo gerenciamento das finanças, disponibilizando endpoints para operações CRUD.

## Tecnologias utilizadas

- Node.js
- Express
- MySQL
- mysql2
- CORS
- dotenv
- Jest
- Supertest
- Swagger
- swagger-ui-express
- swagger-jsdoc

## Estrutura do projeto

```text
backend/
│
├── src/
│   ├── config/
│   │   ├── database.js
│   │   └── swagger.js
│   │
│   ├── controllers/
│   │   └── financeController.js
│   │
│   ├── middlewares/
│   │   └── errorHandler.js
│   │
│   ├── routes/
│   │   └── financeRoutes.js
│   │
│   ├── services/
│   │   └── financeService.js
│   │
│   ├── tests/
│   │   └── finance.test.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── package.json
└── README.md
```

## Instalação

Dentro da pasta backend, execute:

```bash
npm install
```

## Configuração do banco de dados

Crie o banco de dados MySQL:

```sql
CREATE DATABASE finance_manager;
```

Configure as variáveis de ambiente no arquivo `.env`:

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=finance_manager
DB_PORT=3306
```

A tabela `finances` utiliza os seguintes campos:

| Campo | Descrição |
|---|---|
| id | Identificador |
| description | Descrição da finança |
| value | Valor da finança |
| category | Categoria da finança |
| type | Tipo da finança |
| created_at | Data de criação |
| updated_at | Data de atualização |

Tipos disponíveis:
- RECEITA
- DESPESA

## Executar a API

Iniciar o servidor:

```bash
npm start
```

Servidor disponível em:

`http://localhost:3000`

## Endpoints

Base URL:

`http://localhost:3000/api/finances`

| Método | Endpoint | Descrição |
|---|---|---|
| GET | /api/finances | Listar finanças |
| GET | /api/finances/:id | Buscar finança por ID |
| POST | /api/finances | Cadastrar finança |
| PUT | /api/finances/:id | Atualizar finança |
| DELETE | /api/finances/:id | Excluir finança |

## Exemplo de cadastro

**POST /api/finances**

```json
{
  "description": "Conta de Luz",
  "value": 200.99,
  "category": "Moradia",
  "type": "DESPESA"
}
```

## Documentação Swagger

A API possui documentação interativa utilizando Swagger.

Acesse:

`http://localhost:3000/api-docs`

Através da interface é possível consultar os endpoints e testar as requisições HTTP.

## Testes

Os testes automatizados utilizam Jest e Supertest.

Executar os testes:

```bash
npm test
```

Os testes contemplam as operações de consulta, cadastro, atualização e exclusão de finanças.

## Objetivo

Desenvolver uma API REST organizada em camadas, utilizando controllers, services, routes, middlewares e integração com banco de dados MySQL.