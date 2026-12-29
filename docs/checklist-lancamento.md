# Checklist de lançamento

Passe por esta lista antes de divulgar o link. Itens marcados já foram conferidos.

## Antes do primeiro deploy (versão para a equipe ver)

- [x] Nenhum segredo, senha ou dado pessoal nos arquivos do repositório
- [x] `.env*` fora do Git (só o `.env.example`, sem valores reais, é versionado)
- [x] Repositório privado no GitHub
- [x] `npm run build` e `npm run lint` passam sem erros
- [x] Arquivos de exemplo do Next removidos de `public/`
- [x] Favicon próprio (`src/app/icon.svg`, símbolo da Fideon)
- [x] Imagem de prévia do link gerada no build (`src/app/opengraph-image.tsx`)
- [x] Endereço do site automático na Vercel (`src/config/site.ts`)
- [ ] Projeto importado na Vercel
- [ ] Proteção por senha ligada na Vercel (Settings → Deployment Protection), se a versão ainda não for pública

## Antes de divulgar para o público

### Conteúdo (marcado com ⚠ no código)

- [ ] Data de lançamento: "primeiro semestre de 2027" (`faq.tsx`, hero)
- [ ] Oferta "30 dias de Fideon Pro grátis" e o nome "Fundador" (`vantagens.tsx`)
- [ ] Cartão na Apple Wallet / Google Wallet sem baixar app (`faq.tsx`)
- [ ] E-mail de contato `oi@fideon.app`: o domínio é da Fideon e a caixa recebe mensagens? (`site.ts`)
- [ ] Logo oficial conferida em todos os tamanhos (topo, menu fixo, rodapé, favicon, prévia)
- [ ] Revisão de ortografia e acentuação

### Inscrições

- [ ] `WAITLIST_WEBHOOK_URL` configurada na Vercel (sem ela o formulário mostra erro)
- [ ] Inscrição de teste feita no site publicado e conferida no destino (planilha, CRM etc.)
- [ ] Alguém responsável por acompanhar a lista

### Legal (LGPD)

- [ ] Página `/privacidade` criada (o link do rodapé ainda leva a uma página inexistente)
- [ ] Texto do formulário diz para que o contato será usado
- [ ] Aviso de cookies, se for instalar analytics ou pixel de anúncios

### Medição

- [ ] Analytics instalado (ex.: Vercel Analytics, Plausible ou Google Analytics)
- [ ] Evento de conversão no envio do formulário

### Domínio

- [ ] Domínio próprio apontado na Vercel (Settings → Domains), com HTTPS
- [ ] `NEXT_PUBLIC_SITE_URL` preenchida com o domínio próprio
- [ ] Redirecionamento de `www` para o domínio principal (ou o inverso)

## Depois de publicar

- [ ] Prévia do link testada no WhatsApp e no LinkedIn
- [ ] Site aberto numa aba anônima, no celular e no computador
- [ ] Testado no Chrome e no Safari do iPhone
- [ ] Lighthouse: performance e acessibilidade ≥ 90
- [ ] Site cadastrado no Google Search Console
