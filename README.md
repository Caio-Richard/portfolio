# Portfólio — Caio Richard

Portfólio pessoal minimalista (**Obsidian & Carmim**) desenvolvido com **Next.js 16**, **TypeScript** e **Tailwind CSS**, com suporte bilíngue (**PT-BR / EN**) e organização em duas abas principais:

- **Projetos Pessoais**: vitrine com capa visual, resumo técnico, stack e links para deploy/repositório.
- **No Trabalho**: estudos de caso sem exposição de dados sensíveis (NDA-safe), com diagramas arquiteturais em SVG e explicação prática do que foi implementado e como opera em produção.

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

### Scripts úteis

- `npm run dev` — servidor de desenvolvimento
- `npm run typecheck` — verificação de tipos TypeScript (`tsc --noEmit`)
- `npm run build` — build de produção
- `npm run start` — executa o build de produção localmente

## Onde editar seu conteúdo

- **Perfil, links e contato:** `src/data/profile.ts`
- **Projetos pessoais:** `src/data/personal-projects.ts`
- **Feitos no trabalho (diagramas + descrições):** `src/data/work-projects.ts`
- **Textos da interface (PT / EN):** `src/data/i18n.ts`
- **Imagens dos projetos pessoais:** coloque os arquivos em `public/images/projects/` e referencie como `/images/projects/nome-da-imagem.png` (ou `.webp`, `.svg`).

## Deploy na Vercel

O projeto já está pronto para deploy contínuo na Vercel: basta importar o repositório `Caio-Richard/portfolio` na Vercel mantendo as configurações padrão de **Next.js**.
