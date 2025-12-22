# Pasta Public

Esta pasta contém arquivos estáticos que são servidos diretamente pelo Next.js.

## Estrutura

Os arquivos nesta pasta são acessíveis através de URLs relativas à raiz do site.

### Exemplo:
- Arquivo: `public/png/monster/1.png`
- URL: `/png/monster/1.png`

## Organização

```
public/
├── png/
│   └── monster/
│       ├── 1.png
│       ├── 2.png
│       ├── 3.png
│       ├── 4.png
│       ├── 5.png
│       └── 6.png
```

## Uso no código

Para usar imagens desta pasta no código React/Next.js:

```tsx
// ✅ Correto - caminho relativo à raiz
<img src="/png/monster/1.png" alt="Monster" />

// ✅ Correto - usando variável com caminho absoluto
const imagePath = '/png/monster/1.png';
<img src={imagePath} alt="Monster" />

// ❌ Incorreto - não inclua "public" no caminho
<img src="/public/png/monster/1.png" alt="Monster" />
```

## Notas

- Todos os arquivos nesta pasta são públicos e acessíveis
- Use caminhos que começam com `/` para referenciar arquivos
- O Next.js automaticamente serve arquivos desta pasta na raiz do domínio

