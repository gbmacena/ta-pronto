# 🍲 Tá Pronto

**Aplicativo de receitas para o dia a dia**, criado com o objetivo de facilitar o acesso, organização e descoberta de receitas caseiras. Idealizado para ajudar pessoas como minhas tias e minha mãe, que antes utilizavam cadernos e agora podem buscar, salvar e organizar receitas direto no celular.

---

## 📱 Telas

### Entrar, lista de receitas e receita aberta

![Entrar, lista de receitas, ingredientes e modo de preparo](./previews/receitas.png)

### Criar, favoritos e perfil

![Nova receita, favoritos, perfil e confirmação para excluir](./previews/conta.png)

---

## ✨ Funcionalidades

- ✅ Cadastro, edição e remoção de receitas
- ✅ Visualização de receitas de outros usuários
- ✅ Favoritar receitas para acesso rápido
- ✅ Cadastro, login e edição de perfil
- ✅ Filtro de receitas por categoria
- ✅ Autenticação via JWT: só quem criou a receita pode editar ou excluir
- ✅ Documentação da API com Swagger
- ✅ Aplicativo mobile com interface amigável

---

## 🛠️ Tecnologias utilizadas

### 🔹 Backend
- **NestJS**
- **TypeScript**
- **Prisma**
- **PostgreSQL**
- **JWT**
- **Swagger**
- **Jest (testes automatizados)**

### 🔹 Frontend (Mobile)
- **React Native**
- **Expo**
- **TypeScript**
- **Zustand**

---

## 🚀 Como rodar

Você precisa de Node 20 e de um PostgreSQL rodando.

### Backend

```bash
cd backend
npm ci
cp .env.example .env
```

Preencha `DATABASE_URL` e `JWT_SECRET` no `.env`. Sem o `JWT_SECRET`, a API não sobe.

```bash
npx prisma migrate deploy
npx prisma generate
npm run start:dev
```

A API abre em `http://localhost:3000` e a documentação (Swagger) em `http://localhost:3000/api`. Para testar as rotas protegidas, faça login em `POST /users/login`, clique em **Authorize** e cole o `access_token`.

### Aplicativo

```bash
cd mobile
npm ci
cp .env.example .env
```

Em `API_URL`, coloque o endereço da API com o IP do computador na rede, como `http://192.168.0.10:3000`. No celular, `localhost` não funciona.

```bash
npx expo start -c
```

Aperte `a` para abrir no emulador Android ou `i` no simulador do iPhone. O projeto usa o Expo SDK 53, e o Expo Go das lojas pode já não abrir essa versão.

### Testes

```bash
cd backend
npm test          # não precisa de banco
npm run test:e2e  # precisa do banco do .env
```

---

## 👨‍💻 Autor

Desenvolvido por **Gabriel Macena**
