# Portfólio de Caio Richard

Site pessoal em **Next.js 16** e **TypeScript**, em português e inglês. O visual é uma mesa de corte: um fio laranja costura a página enquanto a pessoa rola, ligando os trabalhos até o contato.

No ar em <https://caio-richard-portfolio.vercel.app>. Todo push na `main` publica na Vercel.

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`. Antes de publicar, rode `npm run typecheck` e `npm run build`.

## Onde editar

- **Textos (PT e EN):** `src/data/content.ts`
- **E-mail e links:** `src/data/profile.ts`
- **Projetos pessoais:** `src/data/personal-projects.ts`
- **Gráfico diário da Peça 2:** `src/data/daily-results.ts`
- **Cores, papel e fio:** variáveis no começo de `src/app/globals.css`
- **Imagem ao compartilhar o link:** `src/app/opengraph-image.jpg` (1200 × 630)

## Créditos

- Letra do texto: Jost, licença OFL.
- Letra do nome bordado: EMS Allure, licença OFL.
