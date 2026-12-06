import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { servicos } from '@/lib/content';
import { acharHub, hubs } from '@/lib/hubs';
import { SITE, whatsappHref } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return hubs.map((h) => ({ hub: h.slug }));
}

type Props = { params: Promise<{ hub: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { hub } = await params;
  const h = acharHub(hub);
  if (!h) return {};
  return {
    title: h.titulo,
    description: h.descricao,
    alternates: { canonical: `/${h.slug}` },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: 'OCEANTECH Service & Engineering',
      url: `${SITE.url}/${h.slug}`,
      title: h.titulo,
      description: h.descricao,
      images: [{ url: '/img/capa.jpg', width: 2400, height: 1800, alt: 'Equipe da Oceantech ao lado de uma embarcação offshore' }],
    },
  };
}

export default async function HubPage({ params }: Props) {
  const { hub } = await params;
  const h = acharHub(hub);
  if (!h) notFound();

  const lista = h.servicos.map((slug) => servicos.find((s) => s.slug === slug)).filter((s) => !!s);
  const outros = hubs.filter((o) => o.slug !== h.slug);
  const url = `${SITE.url}/${h.slug}`;
  const mensagem = `Olá! Vim pelo site da OCEANTECH e gostaria de um orçamento: ${h.h1.toLowerCase()}.`;

  const dadosEstruturados = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#pagina`,
        url,
        name: h.titulo,
        description: h.descricao,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': `${SITE.url}/#site` },
        about: { '@id': `${SITE.url}/#empresa` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: SITE.url },
          { '@type': 'ListItem', position: 2, name: h.h1, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: h.faq.map((f) => ({
          '@type': 'Question',
          name: f.pergunta,
          acceptedAnswer: { '@type': 'Answer', text: f.resposta },
        })),
      },
    ],
  };

  return (
    <>
      <Header />
      <main id="conteudo">
        <article aria-labelledby="titulo-hub" className="mx-auto max-w-[90rem] px-5 pb-20 pt-10 md:px-10 md:pb-28 md:pt-16">
          <nav aria-label="Você está em" className="text-sm text-grafite">
            <ol className="flex flex-wrap gap-x-2">
              <li>
                <Link href="/" className="underline underline-offset-4 hover:text-verde">
                  Início
                </Link>
                <span aria-hidden="true"> /</span>
              </li>
              <li aria-current="page">{h.h1}</li>
            </ol>
          </nav>

          <h1 id="titulo-hub" className="display mt-8 max-w-5xl text-[clamp(2.75rem,7vw,6.5rem)]">
            {h.h1}
          </h1>
          <p className="mt-8 max-w-[44rem] text-xl leading-relaxed">{h.resposta}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappHref(mensagem)} target="_blank" rel="noopener noreferrer" className="btn btn-primario">
              Pedir orçamento no WhatsApp
            </a>
            <a href={`mailto:${SITE.email}`} className="btn border-2 border-casco">
              Enviar e-mail
            </a>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-7">
              {h.blocos.map((b) => (
                <section key={b.titulo} className="mb-12">
                  <h2 className="display text-[clamp(2rem,4vw,3.25rem)]">{b.titulo}</h2>
                  {b.paragrafos.map((p) => (
                    <p key={p} className="mt-4 max-w-2xl text-lg leading-relaxed">
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            <aside aria-labelledby="titulo-servicos-hub" className="md:col-span-5">
              <h2 id="titulo-servicos-hub" className="display text-[clamp(2rem,4vw,3.25rem)]">
                Serviços relacionados
              </h2>
              <ul className="mt-4 border-t border-casco/25">
                {lista.map((s) => (
                  <li key={s.slug} className="border-b border-casco/25">
                    <Link href={`/servicos/${s.slug}`} className="block py-3 text-lg font-bold hover:text-verde">
                      {s.titulo}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          <section aria-labelledby="titulo-faq-hub" className="mt-8 border-t-4 border-casco pt-10">
            <h2 id="titulo-faq-hub" className="display text-[clamp(2rem,4vw,3.25rem)]">
              Perguntas frequentes
            </h2>
            <dl className="mt-6 max-w-3xl">
              {h.faq.map((f) => (
                <div key={f.pergunta} className="border-t border-casco/25 py-5">
                  <dt className="display text-2xl text-verde md:text-3xl">{f.pergunta}</dt>
                  <dd className="mt-2 text-lg">{f.resposta}</dd>
                </div>
              ))}
            </dl>
          </section>
        </article>

        <section aria-labelledby="titulo-outros-hub" className="bg-casco text-nevoa">
          <div className="mx-auto max-w-[90rem] px-5 py-16 md:px-10 md:py-20">
            <h2 id="titulo-outros-hub" className="display text-[clamp(2rem,4.5vw,4rem)]">
              Veja também
            </h2>
            <ul className="mt-8 grid gap-x-10 md:grid-cols-3">
              {outros.map((o) => (
                <li key={o.slug} className="border-t border-nevoa/25">
                  <Link href={`/${o.slug}`} className="block py-4 text-xl font-bold hover:text-laranja">
                    {o.h1}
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
