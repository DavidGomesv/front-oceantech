import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { certificacoes, servicos } from '@/lib/content';
import { SITE, whatsappHref } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return servicos.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

function achar(slug: string) {
  return servicos.find((s) => s.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const servico = achar(slug);
  if (!servico) return {};
  // Primeira frase da descrição + localização, cortada em palavra inteira para caber em ~160 caracteres.
  const sufixo = ' Base em Aracaju (SE).';
  let primeira = servico.descricao.split(/(?<=\.)\s/)[0];
  if (primeira.length + sufixo.length > 160) {
    // Corta na última vírgula que cabe, para a frase terminar inteira.
    const corte = primeira.slice(0, 160 - sufixo.length).lastIndexOf(',');
    primeira = corte > 40 ? primeira.slice(0, corte) + '.' : primeira.slice(0, 160 - sufixo.length - 1).replace(/\s+\S*$/, '') + '.';
  }
  const descricao = primeira + sufixo;
  return {
    title: `${servico.titulo} em Aracaju (SE)`,
    description: descricao,
    alternates: { canonical: `/servicos/${servico.slug}` },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: 'OCEANTECH Service & Engineering',
      url: `${SITE.url}/servicos/${servico.slug}`,
      title: `${servico.titulo} em Aracaju (SE)`,
      description: descricao,
      images: [{ url: servico.foto?.src ?? '/img/capa.jpg' }],
    },
  };
}

export default async function ServicoPage({ params }: Props) {
  const { slug } = await params;
  const servico = achar(slug);
  if (!servico) notFound();

  const outros = servicos.filter((s) => s.slug !== servico.slug);
  const mensagem = `Olá! Vim pelo site da OCEANTECH e gostaria de um orçamento de ${servico.titulo.toLowerCase()}.`;
  const url = `${SITE.url}/servicos/${servico.slug}`;

  const dadosEstruturados = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: servico.titulo,
        description: servico.descricao,
        url,
        serviceType: servico.titulo,
        provider: { '@type': 'ProfessionalService', '@id': `${SITE.url}/#empresa`, name: 'OCEANTECH Service & Engineering' },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Sergipe' },
          { '@type': 'Country', name: 'Brasil' },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: SITE.url },
          { '@type': 'ListItem', position: 2, name: 'Serviços', item: `${SITE.url}/#servicos` },
          { '@type': 'ListItem', position: 3, name: servico.titulo, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <Header />
      <main id="conteudo">
        <section aria-labelledby="titulo-servico" className="mx-auto max-w-[90rem] px-5 pb-20 pt-10 md:px-10 md:pb-28 md:pt-16">
          <nav aria-label="Você está em" className="text-sm text-grafite">
            <ol className="flex flex-wrap gap-x-2">
              <li>
                <Link href="/" className="underline underline-offset-4 hover:text-verde">
                  Início
                </Link>
                <span aria-hidden="true"> /</span>
              </li>
              <li>
                <Link href="/#servicos" className="underline underline-offset-4 hover:text-verde">
                  Serviços
                </Link>
                <span aria-hidden="true"> /</span>
              </li>
              <li aria-current="page">{servico.titulo}</li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-12 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-7">
              <h1 id="titulo-servico" className="display text-[clamp(2.75rem,7vw,6.5rem)]">
                {servico.titulo}
              </h1>
              <p className="mt-8 max-w-[40rem] text-xl leading-relaxed">{servico.descricao}</p>

              <h2 className="display mt-14 text-4xl">O que inclui</h2>
              <ul className="mt-4 max-w-xl border-t border-casco/25">
                {servico.tags.map((tag) => (
                  <li key={tag} className="border-b border-casco/25 py-3 text-lg font-medium">
                    {tag}
                  </li>
                ))}
              </ul>

              <h2 className="display mt-14 text-4xl">Segurança e normas</h2>
              <p className="mt-4 max-w-xl">
                A equipe é certificada e trabalha em conformidade com {certificacoes.join(', ')}. Atendemos embarcações,
                plataformas offshore e plantas industriais, em manutenções programadas e em atendimentos emergenciais.
              </p>

              <h2 className="display mt-14 text-4xl">Como pedir um orçamento</h2>
              <p className="mt-4 max-w-xl">
                Conte o que precisa pelo WhatsApp, pelo telefone {SITE.telefone} ou pelo e-mail {SITE.email}. A equipe
                responde com um caminho técnico e o orçamento. Nossa base é em {SITE.local}.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappHref(mensagem)} target="_blank" rel="noopener noreferrer" className="btn btn-primario">
                  Pedir orçamento no WhatsApp
                </a>
                <a href={`mailto:${SITE.email}`} className="btn border-2 border-casco">
                  Enviar e-mail
                </a>
              </div>
            </div>

            {servico.foto && (
              <div className="md:col-span-5">
                <div className="foto-zoom relative aspect-[3/4] overflow-hidden bg-casco md:sticky md:top-24">
                  <Image
                    src={servico.foto.src}
                    alt={servico.foto.alt}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        <section aria-labelledby="titulo-outros" className="bg-casco text-nevoa">
          <div className="mx-auto max-w-[90rem] px-5 py-16 md:px-10 md:py-24">
            <h2 id="titulo-outros" className="display text-[clamp(2.25rem,5vw,4.5rem)]">
              Outros serviços
            </h2>
            <ul className="mt-10 grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">
              {outros.map((s) => (
                <li key={s.slug} className="border-t border-nevoa/25">
                  <Link href={`/servicos/${s.slug}`} className="block py-4 text-xl font-bold hover:text-laranja">
                    {s.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
    </>
  );
}
