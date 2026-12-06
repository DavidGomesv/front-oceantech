import { certificacoes, servicos } from '@/lib/content';
import { hubs } from '@/lib/hubs';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

// Resumo em texto simples para assistentes de IA (formato llms.txt).
export function GET() {
  const corpo = `# OCEANTECH Service & Engineering

> Empresa de engenharia naval, offshore e industrial com base em ${SITE.local} e atuação em Sergipe. Presta serviços técnicos de elétrica, automação, mecânica, soldagem, manutenção preditiva e outros para embarcações, plataformas e plantas industriais, em conformidade com ${certificacoes.join(', ')}.

## Temas

${hubs.map((h) => `- [${h.h1}](${SITE.url}/${h.slug}): ${h.descricao}`).join('\n')}

## Serviços

${servicos.map((s) => `- [${s.titulo}](${SITE.url}/servicos/${s.slug}): ${s.descricao}`).join('\n')}

## Contato

- Site: ${SITE.url}
- WhatsApp e telefone: ${SITE.telefone}
- E-mail: ${SITE.email}
- Instagram: ${SITE.instagram}
- Base: ${SITE.local}
`;
  return new Response(corpo, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
