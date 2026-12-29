# Fideon · Landing page

Landing page da lista de lançamento da Fideon, construída com Next.js (App Router), TypeScript e Tailwind CSS v4.

## Como rodar

```bash
npm install          # só na primeira vez
npm run dev          # http://localhost:3000
```

Para testar o envio de inscrições localmente, copie `.env.example` para `.env.local` e preencha `WAITLIST_WEBHOOK_URL`. Sem ela, em desenvolvimento as inscrições só aparecem no terminal.

```bash
cp .env.example .env.local
```

## Scripts

| Comando         | O que faz                                      |
| --------------- | ---------------------------------------------- |
| `npm run dev`   | Servidor de desenvolvimento com hot reload     |
| `npm run build` | Build de produção (roda antes de todo deploy)  |
| `npm start`     | Sobe o build de produção localmente            |
| `npm run lint`  | ESLint                                         |

## Estrutura

```
src/
  app/
    layout.tsx          # <html>, fontes, metadata global (SEO/OG)
    page.tsx            # monta a página juntando as seções
    globals.css         # tokens de cor e tema (Tailwind v4)
    robots.ts           # /robots.txt
    sitemap.ts          # /sitemap.xml
    icon.svg            # favicon (símbolo da Fideon)
    opengraph-image.tsx # prévia do link ao compartilhar (gerada no build)
    _og-fonts/          # fontes da IDV usadas só na prévia
    actions/waitlist.ts # recebe as inscrições e envia ao webhook
  components/
    sections/           # uma seção da página por arquivo
    app/                # celular e telas do app (ilustrações)
    hero/               # prévia interativa do hero
    motion/             # animações de entrada, inclinação e contador
    brand/logo.tsx      # logo oficial
  config/site.ts        # nome, tagline, descrição, CTA, menu, contato
public/media/           # imagens
docs/                   # briefing e checklist de lançamento
```

## Por onde começar a editar

1. `src/config/site.ts` — nome do produto, tagline, descrição e texto do CTA. Isso alimenta o cabeçalho, os botões e o SEO.
2. `docs/briefing.md` — preencha antes de escrever o texto da página.
3. `src/components/sections/` — substitua os textos de exemplo de cada seção.
4. Para reordenar ou remover seções, edite `src/app/page.tsx`.

A ordem atual das seções é: Hero → Como funciona → Painel → Para quem é → Vantagens da lista → Perguntas → CTA final → Rodapé.

## Deploy

O caminho mais curto é a [Vercel](https://vercel.com): importe o repositório e cada push na branch `master` publica automaticamente.

Variáveis de ambiente na Vercel:

| Variável | Obrigatória | Para que serve |
| --- | --- | --- |
| `WAITLIST_WEBHOOK_URL` | sim | Para onde vão as inscrições. Sem ela o formulário mostra erro. |
| `NEXT_PUBLIC_SITE_URL` | não | Só com domínio próprio. Sem ela, usa o domínio de produção da Vercel. |

Antes de ir ao ar, passe pelo `docs/checklist-lancamento.md`.
