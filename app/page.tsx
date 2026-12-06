import { Atuacao } from '@/components/Atuacao';
import { Certificacoes } from '@/components/Certificacoes';
import { Contato } from '@/components/Contato';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Metodo } from '@/components/Metodo';
import { Perguntas, perguntas } from '@/components/Perguntas';
import { Projetos } from '@/components/Projetos';
import { Servicos } from '@/components/Servicos';
import { Sobre } from '@/components/Sobre';
import { certificacoes, servicos } from '@/lib/content';
import { SITE } from '@/lib/site';

// Só dados que já aparecem no site. Endereço completo, horário e redes sociais entram aqui quando existirem.
const dadosEstruturados = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE.url}/#empresa`,
      name: 'OCEANTECH Service & Engineering',
      alternateName: 'OCEANTECH',
      url: SITE.url,
      description:
        'Engenharia naval, offshore e industrial: elétrica, automação, mecânica, soldagem, manutenção preditiva e outros serviços para embarcações, plataformas e indústria.',
      email: SITE.email,
      telephone: '+55 79 99913-5228',
      logo: `${SITE.url}/icon.png`,
      image: `${SITE.url}/img/capa.jpg`,
      address: { '@type': 'PostalAddress', addressLocality: 'Aracaju', addressRegion: 'SE', addressCountry: 'BR' },
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Sergipe' },
        { '@type': 'City', name: 'Aracaju' },
        { '@type': 'Country', name: 'Brasil' },
      ],
      sameAs: [SITE.instagram],
      knowsAbout: certificacoes,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Serviços',
        itemListElement: servicos.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.titulo, description: s.descricao, url: `${SITE.url}/servicos/${s.slug}` },
        })),
      },
    },
    { '@type': 'WebSite', '@id': `${SITE.url}/#site`, url: SITE.url, name: 'OCEANTECH', inLanguage: 'pt-BR' },
    {
      '@type': 'WebPage',
      '@id': `${SITE.url}/#pagina`,
      url: SITE.url,
      name: 'OCEANTECH | Manutenção naval e engenharia offshore em Sergipe',
      isPartOf: { '@id': `${SITE.url}/#site` },
      about: { '@id': `${SITE.url}/#empresa` },
      inLanguage: 'pt-BR',
    },
    {
      '@type': 'FAQPage',
      mainEntity: perguntas.map((p) => ({
        '@type': 'Question',
        name: p.pergunta,
        acceptedAnswer: { '@type': 'Answer', text: p.resposta },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Certificacoes />
        <Sobre />
        <Servicos />
        <Atuacao />
        <Metodo />
        <Projetos />
        <Perguntas />
        <Contato />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
    </>
  );
}
