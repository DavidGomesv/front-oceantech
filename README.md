# OCEANTECH, site institucional

Next.js (App Router) + Tailwind CSS 4, publicado na Vercel em https://www.oceantechse.com.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # checagem de produção
```

## Estrutura

- `app/page.tsx` e `components/`: página inicial por seções.
- `app/links/page.tsx`: página de links para a bio do Instagram (`/links`).
- `lib/content.ts`: textos de serviços, diferenciais, projetos. Edite aqui para mudar o conteúdo.
- `lib/site.ts`: telefone, e-mail e WhatsApp.
- `app/globals.css`: cores, tipografia e componentes base.
- `scripts/otimizar-imagens.mjs`: reduz fotos originais grandes para uso na web.

## Design

Direção editorial industrial: verde do brasão, laranja dos macacões, casco escuro; tipografia Archivo condensada;
fotos reais da operação. As skills de design usadas ficam em `.claude/skills`.
