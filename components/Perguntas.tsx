import { certificacoes, servicos } from '@/lib/content';
import { SITE } from '@/lib/site';

// Respostas montadas só com fatos que já estão no site. Servem a quem pergunta a buscadores e a assistentes de IA.
export const perguntas = [
  {
    pergunta: 'Quais serviços a OCEANTECH oferece?',
    resposta: `Atuamos em ${servicos.length} especialidades: ${servicos.map((s) => s.titulo.toLowerCase()).join(', ')}.`,
  },
  {
    pergunta: 'A equipe atende às normas de segurança?',
    resposta: `Sim. A equipe é certificada e trabalha em conformidade com ${certificacoes.join(', ')}.`,
  },
  {
    pergunta: 'Para quais ambientes vocês trabalham?',
    resposta:
      'Para embarcações, plataformas offshore e plantas industriais, em manutenções programadas e em atendimentos emergenciais.',
  },
  {
    pergunta: 'Onde fica a OCEANTECH?',
    resposta: `Nossa base é em ${SITE.local}.`,
  },
  {
    pergunta: 'Como peço um orçamento?',
    resposta: `Chame no WhatsApp ou ligue para ${SITE.telefone}, ou escreva para ${SITE.email}. Descreva o serviço e a equipe responde com um caminho técnico e o orçamento.`,
  },
];

export function Perguntas() {
  return (
    <section aria-labelledby="titulo-perguntas" className="mx-auto max-w-[90rem] px-5 py-20 md:px-10 md:py-28">
      <div className="grid gap-10 md:grid-cols-12 md:gap-10">
        <h2 id="titulo-perguntas" className="display text-[clamp(2.5rem,5.5vw,5rem)] md:col-span-4">
          Perguntas frequentes
        </h2>
        <dl className="md:col-span-8">
          {perguntas.map((p) => (
            <div key={p.pergunta} className="border-t border-casco/25 py-6">
              <dt className="display text-3xl text-verde">{p.pergunta}</dt>
              <dd className="mt-3 max-w-2xl">{p.resposta}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
