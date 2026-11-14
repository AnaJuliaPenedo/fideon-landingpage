# Landing Page

Landing page construída com Next.js (App Router), TypeScript e Tailwind CSS v4.

## Como rodar

```bash
npm install          # só na primeira vez
npm run dev          # http://localhost:3000
```

Antes de publicar, copie `.env.example` para `.env.local` e ajuste a URL do site:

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
  components/sections/   # uma seção da página por arquivo
  config/site.ts         # nome, tagline, descrição, CTA, menu, redes
public/                  # imagens, favicon, og-image
docs/                    # briefing e checklist de lançamento
```

## Por onde começar a editar

1. `src/config/site.ts` — nome do produto, tagline, descrição e texto do CTA. Isso alimenta o cabeçalho, os botões e o SEO.
2. `docs/briefing.md` — preencha antes de escrever o texto da página.
3. `src/components/sections/` — substitua os textos de exemplo de cada seção.
4. Para reordenar ou remover seções, edite `src/app/page.tsx`.

A ordem atual das seções é: Header → Hero → Benefícios → Como funciona → FAQ → CTA final → Footer.

## Deploy

O caminho mais curto é a [Vercel](https://vercel.com): conecte o repositório, defina `NEXT_PUBLIC_SITE_URL` nas variáveis de ambiente e cada push na branch principal publica automaticamente.

Antes de ir ao ar, passe pelo `docs/checklist-lancamento.md`.
