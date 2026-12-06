import Image from 'next/image';
import { SITE } from '@/lib/site';

export function Footer() {
  return (
    <footer className="bg-casco text-nevoa">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex items-center gap-3">
          <Image src="/img/logo-branca.png" alt="" width={32} height={32} className="h-8 w-8 object-contain" />
          <p className="leading-tight">
            <span className="display block text-xl">{SITE.nome}</span>
            <span className="text-sm text-aco">Engenharia naval, offshore e industrial</span>
          </p>
        </div>
        <p className="text-sm text-aco">
          &copy; {new Date().getFullYear()} {SITE.nome} {SITE.assinatura}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
