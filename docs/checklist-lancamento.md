# Checklist de lançamento

Passe por esta lista antes de divulgar o link.

## Conteúdo

- [ ] `src/config/site.ts` com nome, tagline, descrição e CTA reais
- [ ] Nenhum texto de exemplo ("Benefício um", "a promessa principal") sobrou
- [ ] Um único CTA principal, repetido no topo e no fim
- [ ] Revisão de ortografia e acentuação
- [ ] Links do menu e dos botões levam ao destino certo
- [ ] Dados de contato e informações legais no rodapé

## SEO e compartilhamento

- [ ] `<title>` com até ~60 caracteres e `description` com até ~155
- [ ] `NEXT_PUBLIC_SITE_URL` configurada no ambiente de produção
- [ ] Imagem Open Graph (1200×630) em `public/` e referenciada no `layout.tsx`
- [ ] Prévia testada no WhatsApp e no LinkedIn
- [ ] Favicon próprio em `src/app/favicon.ico`
- [ ] `/robots.txt` e `/sitemap.xml` respondendo corretamente
- [ ] Um único `<h1>` na página, com hierarquia de títulos coerente
- [ ] Toda imagem com `alt` descritivo

## Técnico

- [ ] `npm run build` passa sem erros
- [ ] `npm run lint` sem avisos
- [ ] Imagens via `next/image`, em WebP, com dimensões definidas
- [ ] Testado no mobile (360px), tablet e desktop
- [ ] Testado no Chrome e no Safari/iOS
- [ ] Modo escuro conferido (o tema segue a preferência do sistema)
- [ ] Lighthouse: performance e acessibilidade ≥ 90
- [ ] Navegação por teclado funciona e o foco é visível

## Conversão

- [ ] Formulário/CTA testado de ponta a ponta — o lead realmente chega
- [ ] Mensagem de sucesso e de erro no formulário
- [ ] Analytics instalado e registrando visitas
- [ ] Evento de conversão configurado (clique no CTA ou envio do formulário)
- [ ] Pixel de anúncios instalado, se for rodar tráfego pago

## Legal

- [ ] Política de privacidade publicada (obrigatório pela LGPD ao coletar dados)
- [ ] Aviso de cookies, se houver rastreamento de terceiros
- [ ] Consentimento explícito no formulário para contato por e-mail/WhatsApp

## Depois do deploy

- [ ] Domínio apontado e HTTPS ativo
- [ ] Redirecionamento de `www` para o domínio principal (ou o inverso)
- [ ] Página indexada no Google Search Console
- [ ] Link final aberto em uma aba anônima, do zero, para conferir
