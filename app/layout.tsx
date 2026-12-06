import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';
import { SITE } from '@/lib/site';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

const descricao =
  'Elétrica, automação, soldagem, mecânica e manutenção preditiva para embarcações, plataformas e indústria. Equipe certificada NR-10, NR-33 e NR-35. Aracaju, SE.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'OCEANTECH | Engenharia naval, offshore e industrial em Aracaju (SE)',
    template: '%s | OCEANTECH',
  },
  description: descricao,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE.url,
    siteName: 'OCEANTECH Service & Engineering',
    title: 'OCEANTECH | Engenharia naval, offshore e industrial em Aracaju (SE)',
    description: descricao,
    images: [{ url: '/img/capa.jpg', width: 2400, height: 1800, alt: 'Equipe da Oceantech ao lado de uma embarcação offshore' }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: '#0c1512',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-laranja focus:px-4 focus:py-2 focus:font-bold focus:text-casco"
        >
          Ir para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
