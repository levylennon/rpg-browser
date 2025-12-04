# RPG Browser

Um jogo de navegador estilo RPG inspirado em Dofus, The Crims e Tribal Wars.

## 🎮 Características

- **Sistema de Personagem**: Níveis, experiência, atributos e classes
- **Sistema de Equipamentos**: Armas, armaduras e acessórios com atributos
- **Sistema de Inventário**: Gerenciamento de itens com stack e slots limitados
- **Sistema de Profissões**: 6 profissões diferentes (Alquimista, Ferreiro, Joalheiro, Alfaiate, Carpinteiro, Fazendeiro)
- **Sistema de Craft**: Criação de itens usando receitas e ingredientes
- **Sistema de Combate**: Batalhas por turnos contra inimigos
- **Persistência Local**: Dados salvos no localStorage do navegador

## 🏗️ Estrutura do Projeto

```
my-app/
├── app/                    # Páginas Next.js (App Router)
│   ├── page.tsx           # Dashboard
│   ├── inventory/         # Página de Inventário
│   ├── equipment/         # Página de Equipamentos
│   ├── professions/       # Página de Profissões
│   ├── craft/             # Página de Craft
│   └── combat/            # Página de Combate
├── components/
│   ├── ui/                # Componentes base reutilizáveis
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── ProgressBar.tsx
│   │   └── Badge.tsx
│   ├── game/              # Componentes específicos do jogo
│   │   ├── CharacterStats.tsx
│   │   └── ItemCard.tsx
│   └── layout/            # Componentes de layout
│       └── Navigation.tsx
├── data/                  # Dados mockados
│   ├── items.ts           # Itens do jogo
│   ├── professions.ts    # Profissões
│   ├── recipes.ts         # Receitas de craft
│   ├── enemies.ts         # Inimigos
│   └── initialCharacter.ts # Personagem inicial
├── hooks/                 # Custom hooks
│   ├── useCharacter.ts   # Gerenciamento de personagem
│   └── useInventory.ts   # Gerenciamento de inventário
├── lib/                   # Utilitários
│   └── utils.ts          # Funções auxiliares
└── types/                 # Tipos TypeScript
    └── index.ts          # Definições de tipos
```

## 🚀 Como Executar

1. Instale as dependências:
```bash
npm install
```

2. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

3. Abra [http://localhost:3000](http://localhost:3000) no navegador

## 📦 Tecnologias Utilizadas

- **Next.js 16** - Framework React
- **React 19** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS 4** - Estilização
- **LocalStorage** - Persistência de dados

## 🎯 Funcionalidades Principais

### Dashboard
- Visualização de informações do personagem
- Barras de progresso (Vida, Energia, Experiência)
- Estatísticas resumidas
- Resumo do inventário

### Inventário
- Visualização de todos os itens
- Equipar/Desequipar itens
- Usar consumíveis (poções)
- Gerenciamento de quantidade

### Equipamentos
- Visualização de slots de equipamento
- Equipar/Desequipar itens
- Comparação de atributos base vs totais

### Profissões
- Visualização de todas as profissões
- Níveis e experiência de cada profissão
- Barras de progresso

### Craft
- Seleção de profissão
- Visualização de receitas disponíveis
- Verificação de ingredientes
- Criação de itens com tempo de craft

### Combate
- Seleção de inimigos
- Sistema de batalha por turnos
- Cálculo de dano e críticos
- Recompensas (experiência, loot)

## 📝 Notas de Desenvolvimento

- Todos os dados são mockados (sem banco de dados)
- Dados são salvos no localStorage do navegador
- Componentes são reutilizáveis e bem separados
- Foco em performance e código limpo
- TypeScript para type safety

## 🔮 Próximas Melhorias

- Sistema de quests
- Sistema de loja
- Mais itens e receitas
- Sistema de guildas
- Gráficos e animações
- Sistema de achievements
