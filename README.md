# Modus · Site institucional

Landing page institucional da Modus. *Uma nova forma de fazer negócios.*

## Stack
- Next.js 16 (App Router, páginas estáticas) + React 19 + TypeScript
- Tailwind CSS 4 (tokens da marca em `src/app/globals.css`)
- Framer Motion (animações; respeita `prefers-reduced-motion`)
- Lucide Icons
- Fontes Space Grotesk e Inter via `next/font` (auto-hospedadas)

## Rodar
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Estrutura
```
src/
  app/                 layout (SEO/metadados), página, OG image, ícone, robots, sitemap
  config/site.ts       CONTATOS, REDES, LINKS E INTEGRAÇÕES (editar aqui)
  content/home.ts      textos: pilares, produtos, soluções, etapas, princípios, CASES
  components/
    brand/             símbolo e logotipo Modus
    graphics/          edifício (hero), padrão gráfico, ilustrações dos produtos
    layout/            Header, Footer, MotionProvider
    sections/          Hero, Proposta, Produtos, Soluções, Processo, Cases, Sobre, Contato
    ui/                Button, Reveal, SectionHeader
```

## Pendências de configuração
Nenhum dado de contato foi inventado. Preencha em `src/config/site.ts` (ou `.env`):

| Item | Onde | Comportamento enquanto vazio |
|---|---|---|
| URL do site | `NEXT_PUBLIC_SITE_URL` | SEO usa `http://localhost:3000` |
| Endpoint do formulário | `NEXT_PUBLIC_FORM_ENDPOINT` | valida os campos e avisa que o envio não está configurado (não simula sucesso) |
| WhatsApp | `contact.whatsapp` | botão "Falar pelo WhatsApp" leva ao formulário |
| E-mail, telefone, endereço | `contact.*` | não aparecem no rodapé |
| Redes sociais | `social.*` | não aparecem no rodapé |
| Cases reais | `cases` em `src/content/home.ts` + imagens em `public/cases/` | seção mostra 2 espaços "em documentação" |
| Logotipo vetorial original | `src/components/brand/ModusSymbol.tsx` | símbolo vetorizado a partir do manual |
| Foto do hero (opcional) | `src/components/graphics/ArchitectureVisual.tsx` | edifício desenhado em SVG |
