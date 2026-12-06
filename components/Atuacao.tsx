import Link from 'next/link';
import { hubs } from '@/lib/hubs';

export function Atuacao() {
  return (
    <section aria-labelledby="titulo-atuacao" className="bg-casco text-nevoa">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <div className="md:col-span-6">
          <h2 id="titulo-atuacao" className="display text-[clamp(2.5rem,5.5vw,5rem)]">
            Naval, offshore e industrial em Sergipe
          </h2>
          <p className="mt-6 max-w-xl text-lg text-aco">
            Com base em Aracaju (SE), a OCEANTECH cuida da manutenção e da engenharia de embarcações, plataformas e
            plantas industriais. Escolha o tema para ver os serviços, as normas atendidas e as perguntas mais comuns.
          </p>
        </div>
        <ul className="md:col-span-6">
          {hubs.map((h) => (
            <li key={h.slug} className="border-t border-nevoa/25">
              <Link href={`/${h.slug}`} className="block py-5 hover:text-laranja">
                <span className="display block text-3xl">{h.h1}</span>
                <span className="mt-1 block text-aco">{h.descricao}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
