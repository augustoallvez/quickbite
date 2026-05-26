# 📋 Guia de Commits por Membro

Este arquivo orienta cada integrante sobre **quais arquivos commitar** e **qual mensagem usar**.
Siga a ordem abaixo para que o histórico do repositório reflita a participação de todos.

---

## ⚠️ Antes de tudo (Membro 1 faz uma vez)

```bash
git init
git remote add origin https://github.com/SEU_USUARIO/quickbite.git
git checkout -b main
```

---

## 👤 Membro 1 — Setup Inicial & Documentação

**Arquivos:**
- `.gitignore`
- `.env.example`
- `docker-compose.yml`
- `README.md`

```bash
git add .gitignore .env.example docker-compose.yml README.md
git commit -m "chore: setup inicial do projeto, documentação e orquestração Docker"
git push -u origin main
```

---

## 👤 Membro 2 — Backend (API REST)

> Faça pull antes de começar:
> ```bash
> git pull origin main
> ```

**Arquivos:**
- `backend/models.py`
- `backend/database.py`
- `backend/routes.py`
- `backend/main.py`
- `backend/requirements.txt`
- `backend/Dockerfile`

```bash
git add backend/
git commit -m "feat(backend): implementa API REST com FastAPI — modelos, rotas e Dockerfile"
git push origin main
```

---

## 👤 Membro 3 — Frontend (Interface)

> Faça pull antes de começar:
> ```bash
> git pull origin main
> ```

**Arquivos:**
- `frontend/index.html`
- `frontend/style.css`
- `frontend/app.js`
- `frontend/Dockerfile`

```bash
git add frontend/
git commit -m "feat(frontend): cria interface de delivery com HTML, CSS e JS"
git push origin main
```

---

## 👤 Membro 4 — CI/CD (GitHub Actions)

> Faça pull antes de começar:
> ```bash
> git pull origin main
> ```

**Arquivos:**
- `.github/workflows/ci.yml`

```bash
git add .github/
git commit -m "ci: adiciona pipeline GitHub Actions com build e testes de integração"
git push origin main
```

---

## ✅ Resultado esperado no histórico

```
* ci: adiciona pipeline GitHub Actions com build e testes de integração   ← Membro 4
* feat(frontend): cria interface de delivery com HTML, CSS e JS            ← Membro 3
* feat(backend): implementa API REST com FastAPI — modelos, rotas e Dockerfile ← Membro 2
* chore: setup inicial do projeto, documentação e orquestração Docker      ← Membro 1
```

---

## 💡 Dicas

- Cada membro deve configurar seu Git local antes do commit:
  ```bash
  git config user.name  "Seu Nome Completo"
  git config user.email "seu@email.com"
  ```
- Nunca versione o arquivo `.env` (ele está no `.gitignore`).
- Em caso de conflito, resolva com `git pull --rebase origin main` antes do push.
