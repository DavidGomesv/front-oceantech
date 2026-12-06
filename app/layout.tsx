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
  'Engenharia naval, offshore e industrial com padrão internacional: elétrica, automação, mecânica, soldagem, manutenção preditiva e mais. Atendimento em Aracaju, SE.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'OCEANTECH Service & Engineering | Engenharia naval, offshore e industrial',
    template: '%s | OCEANTECH',
  },
  description: descricao,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE.url,
    siteName: 'OCEANTECH Service & Engineering',
    title: 'OCEANTECH Service & Engineering',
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
    <html lang="pt-BR" className={archivo.variable}>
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
