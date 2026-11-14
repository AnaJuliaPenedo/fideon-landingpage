# Briefing da landing page

Preencha este documento antes de escrever o texto da página. Cada resposta vira
conteúdo direto de uma seção.

> Status: **a preencher** · Última atualização: —

## 1. O essencial

- **Produto/serviço:**
- **Objetivo da página (escolha um):** gerar leads · vender · agendar demo · captar inscrições
- **Ação única que a pessoa deve tomar (CTA):**
- **O que conta como sucesso:** ex. 50 leads/mês, 3% de conversão

Uma landing page tem **um** objetivo. Se houver dois CTAs concorrentes, a conversão cai.

## 2. Público

- **Quem é:** cargo, momento de vida, nível de conhecimento
- **Dor principal:**
- **O que já tentou e não funcionou:**
- **Principais objeções:** preço · falta de tempo · desconfiança · "isso serve pra mim?"

## 3. Oferta

- **Promessa em uma frase:**
- **3 benefícios (resultado, não característica):**
  1.
  2.
  3.
- **Diferencial frente às alternativas:**
- **Preço / condições:**
- **Redutor de risco:** garantia, teste grátis, cancelamento fácil

## 4. Prova

- **Depoimentos disponíveis:** (nome, cargo, resultado)
- **Números:** clientes, anos de mercado, avaliação
- **Logos / parcerias / certificações:**

## 5. Conteúdo e identidade

- **Tom de voz:** ex. direto e técnico · acolhedor · informal
- **Cores e fontes:** (ou "definir com Claude")
- **Imagens disponíveis:** fotos, mockups, ilustrações
- **Referências que você gosta:** links

## 6. Técnico

- **Domínio:**
- **Onde os leads chegam:** e-mail, planilha, CRM, WhatsApp
- **Ferramenta de formulário:** ex. Formspree, Resend, HubSpot
- **Analytics:** ex. Google Analytics, Plausible, Vercel Analytics
- **Pixel de anúncios:** Meta, Google Ads
- **Prazo desejado:**

## Mapa das seções

| Seção         | De onde vem o conteúdo         | Arquivo                                        |
| ------------- | ------------------------------ | ---------------------------------------------- |
| Hero          | itens 1 e 3 (promessa + CTA)   | `src/components/sections/hero.tsx`             |
| Benefícios    | item 3                         | `src/components/sections/beneficios.tsx`       |
| Como funciona | passos da entrega              | `src/components/sections/como-funciona.tsx`    |
| FAQ           | objeções do item 2             | `src/components/sections/faq.tsx`              |
| CTA final     | itens 1 e 3 (promessa + risco) | `src/components/sections/cta-final.tsx`        |
| Rodapé        | dados legais e contato         | `src/components/sections/footer.tsx`           |

Seções opcionais a considerar depois: depoimentos, tabela de preços, sobre/autoridade, comparativo com alternativas.
