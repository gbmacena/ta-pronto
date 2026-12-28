# Tá Pronto

Aplicativo de celular para guardar, buscar e organizar receitas. Fiz pensando nas minhas tias e na minha mãe, que anotavam tudo em cadernos.

## Telas

### Entrar, lista de receitas, busca por ingredientes e receita aberta

![Entrar, lista de receitas, busca por "ovo, leite" e receita aberta](./previews/receitas.png)

### Criar, favoritos e perfil

![Nova receita, favoritos, perfil e confirmação para excluir](./previews/conta.png)

## Funcionalidades

- Cadastro, edição e remoção de receitas
- Visualização de receitas de outros usuários
- Favoritar receitas para acesso rápido
- Cadastro, login e edição de perfil
- Busca por nome, categoria ou ingredientes: "ovo, leite" mostra as receitas que levam os dois
- Filtro de receitas por categoria
- Autenticação via JWT: só quem criou a receita pode editar ou excluir
- Documentação da API com Swagger

## Tecnologias utilizadas

### Backend
- **NestJS**
- **TypeScript**
- **Prisma**
- **PostgreSQL**
- **JWT**
- **Swagger**
- **Jest (testes automatizados)**

### Frontend (Mobile)
- **React Native**
- **Expo**
- **TypeScript**
- **Zustand**

## Como rodar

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

```bash
cd mobile
npm test          # a busca de receitas
```

## Autor

Desenvolvido por **Gabriel Macena**
