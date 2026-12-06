import { Certificacoes } from '@/components/Certificacoes';
import { Contato } from '@/components/Contato';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Metodo } from '@/components/Metodo';
import { Projetos } from '@/components/Projetos';
import { Servicos } from '@/components/Servicos';
import { Sobre } from '@/components/Sobre';
import { SITE } from '@/lib/site';

const dadosEstruturados = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'OCEANTECH Service & Engineering',
  url: SITE.url,
  email: SITE.email,
  telephone: '+55 79 99913-5228',
  logo: `${SITE.url}/img/logo-branca.png`,
  address: { '@type': 'PostalAddress', addressLocality: 'Aracaju', addressRegion: 'SE', addressCountry: 'BR' },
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
        <Metodo />
        <Projetos />
        <Contato />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
    </>
  );
}
