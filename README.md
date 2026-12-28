# ddaniel.me

Cartão de apresentação editorial one-pager — Astro + Tailwind CSS v4.

## Comandos

Instalar dependências:

```bash
bun install
```

Rodar em desenvolvimento:

```bash
bun run dev
```

Build de produção:

```bash
bun run build
```

Pré-visualizar o build:

```bash
bun run preview
```

## Estrutura

- `src/styles/global.css` — tokens do design system "Editorial Monograph" (Tailwind v4 `@theme`)
- `src/data/site.ts` — conteúdo textual centralizado (hero, manifesto, pilares, contato)
- `src/components/` — componentes da página (Header, Hero, Manifesto, Skills, Contact, Footer, Icon)
- `src/layouts/BaseLayout.astro` — shell com SEO e fontes self-hosted
- `stitch-reference/` — arquivos de referência das telas Stitch (Produção/Tablet/Mobile)

> Observação: o badge de disponibilidade ("Disponível para novos projetos") foi removido por decisão de escopo.
