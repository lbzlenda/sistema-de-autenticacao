# Relatório Técnico — Sistema de Cadastro e Autenticação

**Disciplina:** Desenvolvimento Web  
**Atividade:** Formulários de Cadastro e Autenticação  
**Data:** Junho de 2026

---

## Sumário

1. [Visão Geral do Projeto](#1-visão-geral-do-projeto)
2. [Tecnologias Utilizadas](#2-tecnologias-utilizadas)
3. [Estrutura de Diretórios](#3-estrutura-de-diretórios)
4. [Passo a Passo de Criação](#4-passo-a-passo-de-criação)
   - 4.1 [Pré-requisitos](#41-pré-requisitos)
   - 4.2 [Criando o Backend](#42-criando-o-backend)
   - 4.3 [Criando o Frontend](#43-criando-o-frontend)
5. [Arquivos do Backend](#5-arquivos-do-backend)
6. [Arquivos do Frontend](#6-arquivos-do-frontend)
7. [Como Executar o Projeto](#7-como-executar-o-projeto)
8. [Validações Implementadas](#8-validações-implementadas)
9. [Fluxo da Aplicação](#9-fluxo-da-aplicação)
10. [Requisitos Atendidos](#10-requisitos-atendidos)

---

## 1. Visão Geral do Projeto

O projeto consiste em um sistema web completo de **cadastro e autenticação de usuários**, dividido em duas partes independentes:

- **Backend:** API REST desenvolvida com Node.js e Express, responsável por receber os dados do formulário, validá-los, armazená-los no banco de dados SQLite e retornar as respostas adequadas.
- **Frontend:** Interface de usuário desenvolvida com React, utilizando React Hook Form para gerenciar os formulários e Axios para realizar as requisições HTTP ao backend.

---

## 2. Tecnologias Utilizadas

### Backend

| Tecnologia | Versão | Finalidade |
|---|---|---|
| Node.js | 18+ | Ambiente de execução JavaScript no servidor |
| Express | 5.x | Framework para criação da API REST |
| better-sqlite3 | 12.x | Banco de dados SQLite síncrono |
| bcryptjs | 3.x | Criptografia de senhas com hash |
| cors | 2.x | Liberação de requisições cross-origin (Frontend → Backend) |

### Frontend

| Tecnologia | Versão | Finalidade |
|---|---|---|
| React | 19.x | Biblioteca para construção da interface |
| Vite | 6.x | Ferramenta de build e servidor de desenvolvimento |
| React Hook Form | 7.x | Gerenciamento de formulários e validação |
| Axios | 1.x | Requisições HTTP para a API |

---

## 3. Estrutura de Diretórios

```
projeto aula 12/
├── .gitignore
├── RELATORIO.md
│
├── Backend/
│   ├── package.json
│   ├── server.js
│   ├── db.js
│   └── routes/
│       └── auth.js
│
└── Frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── api/
        │   └── axios.js
        └── components/
            ├── RegisterForm.jsx
            ├── LoginForm.jsx
            └── Dashboard.jsx
```

---

## 4. Passo a Passo de Criação

### 4.1 Pré-requisitos

Antes de iniciar, certifique-se de ter instalado:

- **Node.js** (versão 18 ou superior) — [https://nodejs.org](https://nodejs.org)
- **npm** (já incluso com o Node.js)

Para verificar se estão instalados, execute no terminal:

```bash
node --version
npm --version
```

---

### 4.2 Criando o Backend

#### Passo 1 — Criar a pasta e inicializar o projeto Node.js

```bash
mkdir Backend
cd Backend
npm init -y
```

O comando `npm init -y` cria o arquivo `package.json` automaticamente com as configurações padrão.

#### Passo 2 — Instalar as dependências

```bash
npm install express better-sqlite3 bcryptjs cors
```

**O que cada pacote faz:**

- `express` — cria o servidor HTTP e as rotas da API
- `better-sqlite3` — permite usar o banco de dados SQLite de forma síncrona
- `bcryptjs` — transforma a senha em hash antes de salvar no banco, protegendo os dados
- `cors` — permite que o frontend (em outra porta) acesse o backend sem bloqueio do navegador

#### Passo 3 — Atualizar os scripts no package.json

Abra o `package.json` e altere a seção `scripts`:

```json
"scripts": {
  "start": "node server.js",
  "dev": "node --watch server.js"
}
```

O `--watch` reinicia o servidor automaticamente ao salvar arquivos (disponível a partir do Node.js 18).

#### Passo 4 — Criar os arquivos do Backend

Crie os seguintes arquivos manualmente ou pelo terminal:

```bash
# Cria o arquivo principal do servidor
type nul > server.js

# Cria o arquivo de banco de dados
type nul > db.js

# Cria a pasta de rotas e o arquivo de autenticação
mkdir routes
type nul > routes\auth.js
```

---

### 4.3 Criando o Frontend

#### Passo 1 — Voltar à raiz do projeto e criar o app React com Vite

```bash
cd ..
npm create vite@latest Frontend -- --template react
```

**Explicação do comando:**
- `npm create vite@latest` — usa o criador oficial do Vite na versão mais recente
- `Frontend` — nome da pasta que será criada
- `-- --template react` — define o template como React (sem TypeScript)

O Vite cria automaticamente toda a estrutura inicial do projeto React.

#### Passo 2 — Entrar na pasta e instalar as dependências base

```bash
cd Frontend
npm install
```

#### Passo 3 — Instalar as dependências adicionais

```bash
npm install react-hook-form axios
```

**O que cada pacote faz:**

- `react-hook-form` — gerencia o estado dos campos do formulário, as validações e os erros sem precisar criar estados manuais com `useState` para cada campo
- `axios` — realiza requisições HTTP (POST, GET, etc.) de forma simplificada, com tratamento automático de JSON e suporte a interceptors

#### Passo 4 — Criar os arquivos adicionais do Frontend

```bash
# Cria a pasta da instância do Axios
mkdir src\api
type nul > src\api\axios.js

# Cria a pasta de componentes
mkdir src\components
type nul > src\components\RegisterForm.jsx
type nul > src\components\LoginForm.jsx
type nul > src\components\Dashboard.jsx
```

---

## 5. Arquivos do Backend

### `db.js` — Configuração do Banco de Dados

Responsável por criar a conexão com o SQLite e garantir que a tabela `users` exista.

```javascript
const Database = require("better-sqlite3");
const path = require("path");

const db = new Database(path.join(__dirname, "database.sqlite"));

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    name      TEXT    NOT NULL,
    email     TEXT    NOT NULL UNIQUE,
    password  TEXT    NOT NULL,
    created_at TEXT   NOT NULL DEFAULT (datetime('now'))
  )
`);

module.exports = db;
```

**Pontos importantes:**
- `CREATE TABLE IF NOT EXISTS` — cria a tabela apenas se ela ainda não existir, evitando erros ao reiniciar o servidor
- `UNIQUE` no campo `email` — o banco rejeita automaticamente e-mails duplicados
- `AUTOINCREMENT` — o `id` é gerado automaticamente pelo banco

---

### `routes/auth.js` — Rotas de Autenticação

Contém as duas rotas da API: cadastro e login.

**Rota POST `/auth/register`:**
1. Valida os dados recebidos (nome, e-mail, senha, confirmação)
2. Verifica se o e-mail já está cadastrado
3. Gera o hash da senha com `bcryptjs`
4. Insere o usuário no banco

**Rota POST `/auth/login`:**
1. Valida se e-mail e senha foram informados
2. Busca o usuário pelo e-mail no banco
3. Compara a senha informada com o hash salvo usando `bcrypt.compareSync`
4. Retorna os dados do usuário (sem a senha)

---

### `server.js` — Servidor Principal

```javascript
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");

const app = express();
const PORT = 3001;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use("/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
```

**Configurações:**
- `cors({ origin: "http://localhost:5173" })` — permite apenas requisições vindas do frontend Vite
- `express.json()` — habilita o Express a ler o corpo das requisições no formato JSON
- Porta `3001` — escolhida para não conflitar com o frontend (porta 5173)

---

## 6. Arquivos do Frontend

### `src/api/axios.js` — Instância Axios

Cria uma instância pré-configurada do Axios para ser reutilizada em todos os componentes:

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001",
  headers: { "Content-Type": "application/json" },
});

export default api;
```

### `src/components/RegisterForm.jsx` — Formulário de Cadastro

Utiliza o hook `useForm` do React Hook Form para:
- Registrar os campos com `register()`
- Definir regras de validação diretamente no `register()`
- Observar o valor da senha com `watch()` para a validação de confirmação
- Bloquear o botão durante o envio com `isSubmitting`

O envio dos dados usa Axios dentro de um bloco `try/catch`:

```javascript
const onSubmit = async (data) => {
  try {
    const res = await api.post("/auth/register", { ...data });
    setServerMsg(res.data.message);      // mensagem de sucesso
  } catch (err) {
    setServerMsg(err.response?.data?.message || "Erro ao conectar com o servidor.");
  }
};
```

### `src/components/LoginForm.jsx` — Formulário de Login

Segue o mesmo padrão do formulário de cadastro, com campos de e-mail e senha. Ao receber resposta de sucesso, chama `onLoginSuccess(user)` para atualizar o estado global em `App.jsx`.

### `src/components/Dashboard.jsx` — Tela Pós-Login

Exibe o nome e e-mail do usuário logado e um botão de logout que reseta o estado da aplicação.

### `src/App.jsx` — Componente Raiz

Gerencia qual tela é exibida usando uma variável de estado `view`:

```javascript
const [view, setView] = useState("login"); // "login" | "register" | "dashboard"
```

---

## 7. Como Executar o Projeto

### Terminal 1 — Iniciar o Backend

```bash
cd Backend
npm start
```

Saída esperada:
```
Servidor rodando em http://localhost:3001
```

### Terminal 2 — Iniciar o Frontend

```bash
cd Frontend
npm run dev
```

Saída esperada:
```
  VITE v6.x.x  ready in Xms

  ➜  Local:   http://localhost:5173/
```

Acesse no navegador: **http://localhost:5173**

---

## 8. Validações Implementadas

### Frontend (React Hook Form)

| Campo | Regra | Mensagem de Erro |
|---|---|---|
| Nome | Obrigatório, mínimo 2 caracteres | "Nome deve ter pelo menos 2 caracteres." |
| E-mail | Obrigatório, formato válido (regex) | "E-mail inválido." |
| Senha | Obrigatória, mínimo 6 caracteres | "Senha deve ter pelo menos 6 caracteres." |
| Confirmar Senha | Deve ser igual ao campo Senha | "As senhas não coincidem." |

### Backend (Express)

| Situação | Código HTTP | Mensagem |
|---|---|---|
| Dados inválidos | 400 | Descrição do erro de validação |
| E-mail duplicado | 409 | "E-mail já cadastrado." |
| Credenciais erradas | 401 | "Credenciais inválidas." |
| Sucesso no cadastro | 201 | "Usuário cadastrado com sucesso!" |
| Sucesso no login | 200 | "Login realizado com sucesso!" |

---

## 9. Fluxo da Aplicação

```
Usuário preenche o formulário
        ↓
React Hook Form valida os campos no frontend
        ↓
  Há erros? → Exibe mensagens de erro abaixo dos campos
        ↓ (sem erros)
Axios envia POST para o Backend
        ↓
Backend valida os dados novamente (segurança)
        ↓
Backend consulta/insere no banco SQLite
        ↓
Backend retorna JSON com mensagem
        ↓
  Erro na resposta? → catch exibe a mensagem de erro do servidor
        ↓ (sucesso)
Cadastro: exibe mensagem de sucesso
Login: redireciona para o Dashboard
```

---

## 10. Requisitos Atendidos

| Requisito da Atividade | Como foi atendido |
|---|---|
| Banco de Dados SQLite | `better-sqlite3` — arquivo `db.js` cria e gerencia o banco |
| React Hook Form | Usado em `RegisterForm.jsx` e `LoginForm.jsx` para estado e validação |
| Campos Nome, E-mail, Senha, Confirmação | Presentes no `RegisterForm.jsx` com labels e IDs acessíveis |
| Validação no Frontend | Regras definidas no `register()` do React Hook Form |
| Validação no Backend | Função `validateRegisterBody()` em `routes/auth.js` |
| Mensagens de erro descritivas | Exibidas por campo (frontend) e como banner (erros do servidor) |
| Axios com método POST e bloco catch | Implementado em `RegisterForm.jsx` e `LoginForm.jsx` |
| Diretórios `/Frontend` e `/Backend` | Estrutura criada na raiz do projeto |
| Código modular | Separação em `db.js`, `routes/auth.js`, `server.js`, componentes React |
