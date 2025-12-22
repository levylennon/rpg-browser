# RPG Browser Game

Jogo RPG desenvolvido com Next.js, TypeScript e MongoDB.

## Configuração

### 1. Instalar dependências

```bash
npm install
# ou
pnpm install
```

### 2. Configurar MongoDB

Crie um arquivo `.env.local` na raiz do projeto com:

```env
MONGODB_URI=mongodb://localhost:27017/rpg-browser
```

Ou para MongoDB Atlas:
```env
MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/rpg-browser
```

### 3. Popular banco de dados (opcional)

Execute o script de seed para popular o banco com dados iniciais:

```bash
npx ts-node scripts/seed.ts
```

### 4. Executar o projeto

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## Estrutura do Projeto

- `/app` - Páginas Next.js
- `/components` - Componentes React organizados por funcionalidade
- `/data` - Dados mockados padrão
- `/hooks` - Custom hooks
- `/lib` - Utilitários e configurações
- `/models` - Modelos Mongoose
- `/types` - Definições TypeScript
- `/app/api` - API Routes (Next.js)

## Funcionalidades

- ✅ Sistema de personagem com stats, equipamentos e profissões
- ✅ Sistema de inventário
- ✅ Sistema de combate
- ✅ Sistema de craft
- ✅ Mercado global
- ✅ Ferramentas administrativas (Tools)
- ✅ Persistência no localStorage (dados do jogador)
- ✅ Integração com MongoDB (dados mockados)
- ✅ Campo de imagem para itens e monstros

## Páginas

- `/` - Dashboard
- `/inventory` - Inventário
- `/equipment` - Equipamentos
- `/professions` - Profissões
- `/craft` - Craft
- `/combat` - Combate
- `/market` - Mercado
- `/tools` - Ferramentas Administrativas
