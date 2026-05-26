# 🍔 QuickBite — Sistema de Delivery Online

![CI — Docker Build](https://github.com/SEU_USUARIO/quickbite/actions/workflows/ci.yml/badge.svg)

> Plataforma de delivery que conecta clientes a restaurantes locais, permitindo navegar pelo cardápio, montar pedidos e acompanhar o status em tempo real.

---

## 📋 Sobre o Projeto

O **QuickBite** é uma aplicação web full-stack de delivery. O sistema permite que usuários:

- 🍽 Naveguem pelo **cardápio** organizado por categorias
- 🛒 Montem seu **pedido** com controle de quantidade
- 📦 Realizem o **checkout** informando nome e endereço
- 🔍 **Acompanhem o status** dos pedidos realizados

---

## 🛠 Tecnologias Utilizadas

### Backend
| Tecnologia | Versão | Função |
|---|---|---|
| Python | 3.12 | Linguagem principal |
| FastAPI | 0.111 | Framework web / API REST |
| Uvicorn | 0.30 | Servidor ASGI |
| Pydantic | 2.7 | Validação de dados |

### Frontend
| Tecnologia | Versão | Função |
|---|---|---|
| HTML5 / CSS3 / JS | — | Interface do usuário |
| Nginx | Alpine | Servidor estático |

### Executando o frontend localmente
Se quiser testar apenas a interface estática localmente, entre na pasta `frontend` e sirva os arquivos estáticos. Exemplos:

```bash
# Com Python 3 (porta 3000)
cd frontend
python -m http.server 3000

# Ou usando um servidor simples via npx
npx serve frontend -l 3000
```



### Infraestrutura
| Tecnologia | Função |
|---|---|
| Docker | Containerização |
| Docker Compose | Orquestração |
| GitHub Actions | CI/CD |

---

## 🚀 Guia de Instalação

### Pré-requisitos
- [Git](https://git-scm.com/)
- [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/)

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/augustoallvez/quickbite.git
cd quickbite

# 2. Configure as variáveis de ambiente
cp .env.example .env

# 3. Suba os containers
docker compose up --build
```

| Serviço | URL |
|---|---|
| 🌐 Frontend | http://localhost:3000 |
| ⚙️ API | http://localhost:8000 |
| 📄 Swagger | http://localhost:8000/docs |

```bash
# Encerrar
docker compose down
```

---

## 📡 Endpoints da API

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/menu` | Lista todos os itens do cardápio |
| `GET` | `/menu/{categoria}` | Filtra por categoria |
| `POST` | `/orders` | Cria um novo pedido |
| `GET` | `/orders` | Lista todos os pedidos |
| `GET` | `/orders/{id}` | Busca pedido pelo ID |
| `PATCH` | `/orders/{id}/status` | Atualiza status do pedido |

---

## 🏗 Estrutura do Projeto

```
quickbite/
├── .github/
│   └── workflows/
│       └── ci.yml          # Pipeline CI/CD
├── backend/
│   ├── models.py           # Modelos de dados (Pydantic)
│   ├── database.py         # Dados e "banco" em memória
│   ├── routes.py           # Rotas da API
│   ├── main.py             # Entrypoint FastAPI
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── index.html          # Estrutura HTML
│   ├── style.css           # Estilos
│   ├── app.js              # Lógica JavaScript
│   └── Dockerfile
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

---

## 👥 Membros da Squad

| Nome | GitHub | Responsabilidade |
|---|---|---|
| Nome Completo 1 | [@usuario1](https://github.com/usuario1) | Setup, estrutura base e documentação |
| Nome Completo 2 | [@usuario2](https://github.com/usuario2) | Backend (modelos, rotas e API) |
| Nome Completo 3 | [@usuario3](https://github.com/usuario3) | Frontend (HTML, CSS e JS) |
| Nome Completo 4 | [@usuario4](https://github.com/usuario4) | Docker e CI/CD |

---

## 📝 Licença

Projeto desenvolvido para fins acadêmicos.
