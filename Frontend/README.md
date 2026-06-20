# AuthApp

Sistema completo de cadastro e autenticação de usuários com React + Node.js.

> **Live Demo:** _link será adicionado após o deploy_

---

## Funcionalidades

- Cadastro de usuários com validação em duas camadas (frontend + backend)
- Login com hash de senha via bcrypt
- Dashboard protegido com informações do usuário logado
- **Lista paginada de usuários** cadastrados (5 por página)
- Gerenciamento de estado global via **Context API** (`AuthContext`)

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Frontend | React 19, Vite, React Hook Form, Axios |
| Backend | Node.js, Express 5, better-sqlite3, bcryptjs |
| Banco | SQLite (arquivo local) |

## Estrutura

```
projeto aula 12/
├── Backend/
│   ├── server.js          # Servidor Express (porta 3001)
│   ├── db.js              # Inicialização do SQLite
│   └── routes/auth.js     # POST /register, POST /login, GET /users
└── Frontend/
    ├── src/
    │   ├── context/
    │   │   └── AuthContext.jsx   # Contexto global de autenticação
    │   ├── components/
    │   │   ├── LoginForm.jsx
    │   │   ├── RegisterForm.jsx
    │   │   ├── Dashboard.jsx
    │   │   └── UsersList.jsx     # Lista paginada de usuários
    │   └── api/axios.js          # Instância Axios configurada
    └── vercel.json
```

## Como Executar Localmente

### Backend

```bash
cd Backend
npm install
npm run dev   # http://localhost:3001
```

### Frontend

```bash
cd Frontend
npm install
npm run dev   # http://localhost:5173
```

Crie um arquivo `Frontend/.env` com:

```
VITE_API_URL=http://localhost:3001
```

## Deploy

### Frontend — Vercel

1. Acesse [vercel.com](https://vercel.com) e importe este repositório
2. Configure o **Root Directory** como `Frontend`
3. Adicione a variável de ambiente `VITE_API_URL` apontando para a URL do backend no Render
4. Clique em **Deploy**

### Backend — Render

1. Acesse [render.com](https://render.com) e crie um novo **Web Service**
2. Configure o **Root Directory** como `Backend`
3. **Build command:** `npm install`
4. **Start command:** `npm start`
5. Adicione a variável de ambiente `CLIENT_URL` com a URL do frontend no Vercel
6. Clique em **Deploy**

> O banco SQLite é criado automaticamente na primeira execução (`database.sqlite`).
> Para persistência em produção, o Render oferece discos persistentes no plano pago.

## API

| Método | Rota | Descrição |
|--------|------|-----------|
| `POST` | `/auth/register` | Cadastrar novo usuário |
| `POST` | `/auth/login` | Autenticar usuário |
| `GET` | `/auth/users?page=1&limit=5` | Listar usuários com paginação |
