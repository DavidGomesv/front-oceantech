import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SITE, whatsappHref } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Links',
  description: 'Links oficiais da OCEANTECH Service & Engineering: WhatsApp, site, serviços, projetos e contato.',
  alternates: { canonical: '/links' },
  robots: { index: false, follow: true },
};

const mensagem = 'Olá! Vim pelo Instagram da OCEANTECH e gostaria de solicitar um orçamento.';

type Item = {
  rotulo: string;
  descricao: string;
  href: string;
  /** Link que abre fora do site (WhatsApp, mapa) */
  externo?: boolean;
  /** E-mail e telefone usam <a> sem nova aba */
  nativo?: boolean;
};

const itens: Item[] = [
  { rotulo: 'Site oficial', descricao: 'Conheça a OCEANTECH', href: '/' },
  { rotulo: 'Nossos serviços', descricao: 'Elétrica, automação, mecânica, preditiva e mais', href: '/#servicos' },
  { rotulo: 'Projetos realizados', descricao: 'Veja alguns dos nossos trabalhos', href: '/#projetos' },
  {
    rotulo: 'Enviar e-mail',
    descricao: SITE.email,
    href: `mailto:${SITE.email}?subject=Contato%20via%20Instagram`,
    nativo: true,
  },
  { rotulo: 'Ligar agora', descricao: SITE.telefone, href: SITE.telefoneHref, nativo: true },
  {
    rotulo: 'Como chegar',
    descricao: SITE.local,
    href: 'https://www.google.com/maps/search/?api=1&query=Aracaju%2C%20SE',
    externo: true,
  },
];

function Seta({ externo }: { externo?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6 flex-none transition-transform duration-150 group-hover:translate-x-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="square"
    >
      {externo ? <path d="M7 17 17 7M8 7h9v9" /> : <path d="M4 12h15M13 6l6 6-6 6" />}
    </svg>
  );
}

const botao =
  'group flex min-h-[4.5rem] w-full items-center justify-between gap-4 border-2 border-nevoa/35 bg-white/[0.04] px-5 py-4 text-left transition-colors duration-150 hover:border-laranja hover:bg-white/10 active:translate-y-px';

function Conteudo({ item }: { item: Item }) {
  return (
    <>
      <span className="min-w-0">
        <span className="block text-xl font-bold leading-tight">{item.rotulo}</span>
        <span className="mt-0.5 block truncate text-sm text-aco">{item.descricao}</span>
      </span>
      <Seta externo={item.externo} />
    </>
  );
}

export default function LinksPage() {
  return (
    <main id="conteudo" className="min-h-svh bg-casco text-nevoa">
      <div className="mx-auto flex min-h-svh max-w-lg flex-col px-5 pb-10 pt-12">
        <header className="flex items-center gap-4">
          <Image src="/img/logo-branca.png" alt="" width={64} height={64} className="h-16 w-16 object-contain" priority />
          <div>
            <h1 className="display text-5xl">{SITE.nome}</h1>
            <p className="text-aco">Engenharia naval, offshore e industrial</p>
          </div>
        </header>

        <nav aria-label="Links" className="mt-10">
          <a
            href={whatsappHref(mensagem)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[5.5rem] w-full items-center justify-between gap-4 bg-laranja px-5 py-4 text-casco transition-colors duration-150 hover:bg-[#ff6a22] active:translate-y-px"
          >
            <span>
              <span className="block text-2xl font-extrabold leading-tight">Pedir orçamento no WhatsApp</span>
              <span className="mt-0.5 block text-sm font-medium">Resposta direta da equipe técnica</span>
            </span>
            <Seta externo />
          </a>

          <ul className="mt-4 grid gap-3">
            {itens.map((item) => (
              <li key={item.rotulo}>
                {item.externo || item.nativo ? (
                  <a
                    href={item.href}
                    className={botao}
                    {...(item.externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <Conteudo item={item} />
                  </a>
                ) : (
                  <Link href={item.href} className={botao}>
                    <Conteudo item={item} />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-auto pt-12 text-sm text-aco">
          &copy; {new Date().getFullYear()} {SITE.nome} {SITE.assinatura}
        </p>
      </div>
    </main>
  );
}
