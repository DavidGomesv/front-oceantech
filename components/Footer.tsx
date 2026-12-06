import Image from 'next/image';
import Link from 'next/link';
import { hubs } from '@/lib/hubs';
import { SITE } from '@/lib/site';

export function Footer() {
  return (
    <footer className="bg-casco text-nevoa">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-12 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <Image src="/img/logo-branca.png" alt="" width={32} height={32} className="h-8 w-8 object-contain" />
            <p className="leading-tight">
              <span className="display block text-xl">{SITE.nome}</span>
              <span className="text-sm text-aco">Engenharia naval, offshore e industrial</span>
            </p>
          </div>
          <p className="mt-4 max-w-sm text-sm text-aco">Base em {SITE.local}. Atendimento em Sergipe.</p>
        </div>

        <nav aria-label="Rodapé" className="md:col-span-4">
          <p className="text-sm text-aco">Atuação</p>
          <ul className="mt-3 grid gap-2">
            {hubs.map((h) => (
              <li key={h.slug}>
                <Link href={`/${h.slug}`} className="hover:text-laranja">
                  {h.h1}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="text-sm text-aco">Contato</p>
          <ul className="mt-3 grid gap-2">
            <li>
              <a href={SITE.telefoneHref} className="hover:text-laranja">
                {SITE.telefone}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-laranja">
                {SITE.email}
              </a>
            </li>
            <li>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-laranja">
                Instagram @oceantech_se
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-nevoa/15">
        <p className="mx-auto max-w-[90rem] px-5 py-5 text-sm text-aco md:px-10">
          &copy; {new Date().getFullYear()} {SITE.nome} {SITE.assinatura}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
