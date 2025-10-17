
# 🔒 Autenticação JWT

Projeto acadêmico desenvolvido para a disciplina **Programação Back-End Avançada**, implementando um sistema de autenticação baseado em JWT (JSON Web Tokens) com suporte a refresh tokens, middleware de autorização e controle de acesso por roles.

---

## 📌 Funcionalidades

- ✅ Login com geração de token de acesso e refresh token.
- ✅ Middleware de autenticação para proteger rotas.
- ✅ Rota `/refresh` para renovar o token de acesso usando o refresh token.
- ✅ Rota `/logout` para invalidar o refresh token.
- ✅ Controle de acesso por papel (`role: admin | user`).
- ✅ Dados protegidos por role (apenas admins veem dados completos).

---

## 🧩 Estrutura do Projeto
```text
AUTENTICACAO-JWT/
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── index.js
├── middleware/
│   └── middleware.js
└── tokens/
    └── tokenStore.jss
```

## 🛠️ Pré-requisitos

- Node.js v18+ (recomendado v20 ou v22)
- npm ou yarn


## 🚀 Como Rodar o Projeto

1. Clone o repositório:
   ```bash
   git clone <https://github.com/nnathalia/autenticacao-jwt>
   cd autentificacao-jwt
   ```

2. Instale as  dependências:
   ```bash
   npm install
   ```

3. Crie o arquivo .env na raiz do projeto com as variáveis:
   ```bash
    JWT_SECRET =
    REFRESH_SECRET =
    PORT =
   ```

4. Inicie o servidor:
   ```bash
    node index.js
   ```
   O servidor rodará na porta 3000. 

## 🧭 Rotas da API

| Método | Rota         | Descrição                                      | Autenticação | Role Necessária |
|--------|--------------|------------------------------------------------|--------------|------------------|
| POST   | `/login`     | Autentica usuário e retorna tokens             | ❌ Não       | —                |
| POST   | `/refresh`   | Renova o token de acesso usando refresh token  | ❌ Não       | —                |
| POST   | `/logout`    | Invalida o refresh token                       | ❌ Não       | —                |
| GET    | `/usuarios`  | Retorna lista de usuários                      | ✅ Sim       | Qualquer         |
| GET    | `/dados`     | Retorna dados pessoais do usuário logado       | ✅ Sim       | `admin`          |


## 👥 Usuários de Teste

| Username | Password | Role   |
|----------|----------|--------|
| `nath`   | `root`   | `admin`|
| `mari`   | `1234`   | `user` |

## 📝 Observações

- Os tokens são armazenados em memória (usando tokenStore.js) — ideal para fins educacionais.
- Em produção, recomenda-se usar Redis ou banco de dados para gerenciar refresh tokens.
- As credenciais dos usuários estão hard-coded em index.js — em produção, use banco de dados e hash de senhas.

## 💻 Dependências Utilizadas

- ``express``: framework web
- ``jsonwebtoken``: para criação e verificação de JWTs
- ``dotenv``: para carregar variáveis de ambiente

## 📄 Licença

Este projeto é destinado exclusivamente para uso acadêmico e **não possui uma licença formal**.  
Você é livre para estudar, modificar e adaptar o código para fins educacionais.

Desenvolvido por: **Nathalia**