'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { SITE, whatsappHref } from '@/lib/site';

const nav = [
  { rotulo: 'Sobre', href: '/#sobre' },
  { rotulo: 'Serviços', href: '/#servicos' },
  { rotulo: 'Projetos', href: '/#projetos' },
  { rotulo: 'Contato', href: '/#contato' },
];

export function Header() {
  const [aberto, setAberto] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-casco text-nevoa">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 md:px-10">
        <Link href="/" className="flex items-center gap-3" onClick={() => setAberto(false)}>
          <Image src="/img/logo-branca.png" alt="" width={36} height={36} className="h-9 w-9 object-contain" />
          <span className="leading-none">
            <span className="display block text-2xl">{SITE.nome}</span>
            <span className="block text-[0.7rem] font-medium tracking-wide text-aco">{SITE.assinatura}</span>
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="font-medium hover:text-laranja">
              {item.rotulo}
            </Link>
          ))}
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-primario !min-h-10 !px-4 !py-2">
            WhatsApp
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center md:hidden"
          aria-expanded={aberto}
          aria-controls="menu-mobile"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setAberto((v) => !v)}
        >
          <span className="relative block h-3 w-6" aria-hidden="true">
            <span className={`absolute left-0 h-0.5 w-6 bg-current transition-all ${aberto ? 'top-1/2 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 h-0.5 w-6 bg-current transition-all ${aberto ? 'top-1/2 -rotate-45' : 'bottom-0'}`} />
          </span>
        </button>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Principal (celular)"
        hidden={!aberto}
        className="border-t border-white/15 px-5 pb-6 pt-2 md:hidden"
      >
        <ul>
          {nav.map((item) => (
            <li key={item.href} className="border-b border-white/10">
              <Link href={item.href} className="display block py-4 text-3xl" onClick={() => setAberto(false)}>
                {item.rotulo}
              </Link>
            </li>
          ))}
        </ul>
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-primario mt-5 w-full">
          Falar no WhatsApp
        </a>
      </nav>
    </header>
  );
}
