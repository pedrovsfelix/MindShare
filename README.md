# MindShare

Plataforma colaborativa full-stack para times compartilharem, discutirem, votarem nas melhores ideias e gerenciarem membros com controle de papéis (**Membro** e **Admin**).

---

## Funcionalidades

- **Autenticação e Sessão**:
  - Cadastro de conta (`/signup`) e login (`/login`) com autenticação JWT e senha criptografada com `bcryptjs`.
  - Persistência de sessão com validação automática de expiração do token JWT e logout automático em caso de sessão expirada.
  - Roteamento protegido: usuários não autenticados são redirecionados para `/login`, e usuários autenticados são direcionados para `/`.
- **Ideias**:
  - Listagem de ideias em cards com contagem de votos e comentários.
  - Criação de novas ideias via modal (`CreateIdeaDialog`).
  - Visualização detalhada em drawer (`IdeaDetailDrawer`), incluindo comentários e votos.
- **Comentários e Votos**:
  - Criação e listagem de comentários por ideia.
  - Contagem e registro de votos por usuário/ideia.
- **Gestão de Membros (`/members`)**:
  - Listagem de usuários com indicação de papel (**Admin** / **Membro**).
  - Cadastro de novos usuários com seleção de permissão (**Membro** — *Pode ver e criar ideias* ou **Admin** — *Pode gerenciar as listas*).
  - Edição de nome/papel e exclusão de usuários (com proteção contra autoexclusão).

---

## Stack Tecnológica

### Backend (`server/`)
- **Runtime & Linguagem**: Node.js, TypeScript (`tsx`)
- **API GraphQL**: Express 5, Apollo Server 5, TypeGraphQL, GraphQL
- **Banco de Dados & ORM**: Prisma ORM + SQLite
- **Autenticação & Segurança**: JSON Web Token (`jsonwebtoken`), `bcryptjs`, `cors`

### Frontend (`web/`)
- **Framework & Build**: React 19, Vite, TypeScript
- **Estilização & UI**: Tailwind CSS, shadcn/ui + Radix UI, Vaul (Drawer), Lucide React, Sonner (Toasts)
- **Dados & Estado**: Apollo Client 4, Zustand (com `persist`)
- **Roteamento**: React Router DOM 7

---

## Estrutura do Projeto

```text
mindshare/
├── server/                     # API GraphQL (Express + Apollo + TypeGraphQL + Prisma)
│   ├── prisma/
│   │   ├── migrations/         # Migrations do banco SQLite
│   │   ├── prisma.ts           # Instância singleton do PrismaClient
│   │   ├── schema.prisma       # Modelos User, Idea, Vote, Comment e enum Role
│   │   └── seed.ts             # Seed inicial (usuário administrador)
│   ├── src/
│   │   ├── dtos/               # Inputs e Outputs GraphQL
│   │   ├── graphql/            # Contexto GraphQL e decorator @GqlUser
│   │   ├── middlewares/        # Middleware de autenticação (IsAuth)
│   │   ├── models/             # ObjectTypes GraphQL (User, Idea, Comment, Vote)
│   │   ├── resolvers/          # Resolvers (Auth, User, Idea, Comment)
│   │   ├── services/           # Regras de negócio (Auth, User, Idea, Comment, Vote)
│   │   ├── utils/              # Helpers de hash (bcrypt) e JWT
│   │   └── index.ts            # Bootstrap Express + CORS + Apollo Server
│   └── schema.graphql          # Schema GraphQL gerado automaticamente
│
└── web/                        # Aplicação SPA (React + Vite + Apollo Client)
    ├── public/                 # Assets públicos (favicon, ícones)
    └── src/
        ├── assets/             # Logos SVG
        ├── components/         # Layout, Header, Page e componentes shadcn/Radix UI
        ├── lib/
        │   ├── graphql/        # Configuração do Apollo Client, queries e mutations
        │   └── utils.ts        # Utilitário `cn` (clsx + tailwind-merge)
        ├── pages/
        │   ├── Auth/           # Login e Signup
        │   ├── Ideias/         # Listagem, criação, drawer de detalhes e comentários
        │   └── Members/        # Listagem, convite, edição e exclusão de membros
        ├── stores/             # Store de autenticação (Zustand)
        └── types/              # Tipagens compartilhadas
```

---

## Pré-requisitos

- **Node.js** `>= 20`
- **npm** `>= 10`

---

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/pedrovsfelix/MindShare.git
cd MindShare
```

### 2. Configurar e iniciar o Backend (`server/`)

```bash
cd server
npm install
```

Crie o arquivo `.env` na pasta `server/` (baseado em `server/.env.exemple`):

```env
DATABASE_URL="file:./dev.db"
NODE_ENV=development
JWT_SECRET=sua_chave_secreta_jwt
```

Execute o Prisma Client, as migrations e o seed inicial:

```bash
npm run generate
npm run migrate
npm run seed
```

> O seed cria/atualiza o usuário administrador padrão:
> - **E-mail**: `admin@mindshare.com`
> - **Senha**: `admin123`

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

A API GraphQL estará disponível em: **http://localhost:4000/graphql**

### 3. Configurar e iniciar o Frontend (`web/`)

Em outro terminal, a partir da raiz do projeto:

```bash
cd web
npm install
npm run dev
```

A aplicação web estará disponível em: **http://localhost:5173**

---

## Scripts disponíveis

### Backend (`server/package.json`)
| Script | Descrição |
| --- | --- |
| `npm run dev` | Inicia a API em modo watch (`tsx watch src/index.ts`) |
| `npm run generate` | Gera o Prisma Client a partir do `schema.prisma` |
| `npm run migrate` | Executa as migrations do banco (`prisma migrate dev`) |
| `npm run seed` | Executa o seed inicial do banco (`tsx prisma/seed.ts`) |

### Frontend (`web/package.json`)
| Script | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento Vite |
| `npm run build` | Compila TypeScript e gera o bundle de produção |
| `npm run lint` | Executa a análise de código com ESLint |
| `npm run preview` | Pré-visualiza o build de produção localmente |

---

## Principais Operações GraphQL

- **Auth**: `login`, `register`
- **Usuários**: `listUsers`, `getUser`, `createUser`, `updateUser`, `deleteUser`
- **Ideias**: `listIdeas`, `getIdea`, `createIdea`, `updateIdea`, `deleteIdea`
- **Comentários**: `createComment`
