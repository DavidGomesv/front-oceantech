import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { linksBio } from '@/lib/content';
import { SITE, whatsappHref } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Links',
  description: 'Links oficiais da OCEANTECH Service & Engineering: WhatsApp, site, serviços, projetos e contato.',
  alternates: { canonical: '/links' },
};

const mensagem = 'Olá! Vim pelo Instagram da OCEANTECH e gostaria de solicitar um orçamento.';

const linha =
  'group flex items-center justify-between gap-4 border-b border-nevoa/20 px-1 py-5 hover:bg-white/5 focus-visible:bg-white/5';

export default function LinksPage() {
  return (
    <main id="conteudo" className="min-h-svh bg-casco text-nevoa">
      <div className="mx-auto flex min-h-svh max-w-lg flex-col px-6 pb-10 pt-14">
        <header className="flex items-center gap-4">
          <Image src="/img/logo-branca.png" alt="" width={64} height={64} className="h-16 w-16 object-contain" priority />
          <div>
            <h1 className="display text-5xl">{SITE.nome}</h1>
            <p className="text-aco">Engenharia naval, offshore e industrial</p>
          </div>
        </header>

        <nav aria-label="Links" className="mt-12">
          <ul>
            {linksBio.map((item) => {
              if ('destaque' in item) {
                return (
                  <li key={item.rotulo} className="pb-6">
                    <a
                      href={whatsappHref(mensagem)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primario !min-h-16 w-full flex-col !items-start !px-5 text-left"
                    >
                      <span className="text-xl">{item.rotulo}</span>
                      <span className="text-sm font-medium">{item.descricao}</span>
                    </a>
                  </li>
                );
              }
              return (
                <li key={item.rotulo}>
                  <Link href={item.href} className={linha}>
                    <span>
                      <span className="display block text-3xl">{item.rotulo}</span>
                      <span className="text-sm text-aco">{item.descricao}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
            <li>
              <a href={`mailto:${SITE.email}?subject=Contato%20via%20Instagram`} className={linha}>
                <span>
                  <span className="display block text-3xl">E-mail</span>
                  <span className="text-sm text-aco">{SITE.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={SITE.telefoneHref} className={linha}>
                <span>
                  <span className="display block text-3xl">Telefone</span>
                  <span className="text-sm text-aco">{SITE.telefone}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Aracaju%2C%20SE"
                target="_blank"
                rel="noopener noreferrer"
                className={linha}
              >
                <span>
                  <span className="display block text-3xl">Localização</span>
                  <span className="text-sm text-aco">{SITE.local}</span>
                </span>
              </a>
            </li>
          </ul>
        </nav>

        <p className="mt-auto pt-12 text-sm text-aco">
          &copy; {new Date().getFullYear()} {SITE.nome} {SITE.assinatura}
        </p>
      </div>
    </main>
  );
}
