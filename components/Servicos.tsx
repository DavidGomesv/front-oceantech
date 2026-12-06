import Link from 'next/link';
import { servicos } from '@/lib/content';

export function Servicos() {
  return (
    <section id="servicos" aria-labelledby="titulo-servicos" className="bg-nevoa pb-20 md:pb-32">
      <div className="mx-auto max-w-[90rem] px-5 md:px-10">
        <div className="grid gap-8 border-t-4 border-casco pt-10 md:grid-cols-12 md:gap-10 md:pt-14">
          <div className="md:col-span-4">
            <h2 id="titulo-servicos" className="display text-[clamp(2.5rem,5.5vw,5rem)] md:sticky md:top-24">
              O que fazemos
            </h2>
            <p className="mt-6 max-w-sm text-grafite md:sticky md:top-[calc(6rem+6rem)]">
              Treze especialidades técnicas para qualquer demanda de manutenção, reparo e projeto em embarcações,
              plataformas e plantas industriais.
            </p>
          </div>

          <ul className="md:col-span-8">
            {servicos.map((s) => (
              <li key={s.titulo} className="border-b border-casco/25 first:border-t-0">
                <details name="servicos" className="servico group">
                  <summary className="flex items-start justify-between gap-6 py-5 md:py-6">
                    <span>
                      <span className="display block text-[clamp(1.75rem,3.4vw,2.75rem)]">{s.titulo}</span>
                      <span className="mt-1 block text-sm text-grafite">{s.tags.join(' · ')}</span>
                    </span>
                    <span className="mais mt-3" aria-hidden="true" />
                  </summary>
                  <div className="pb-8 pr-10">
                    <p className="max-w-2xl text-lg leading-relaxed">{s.descricao}</p>
                    <Link
                      href={`/servicos/${s.slug}`}
                      className="mt-4 inline-block font-bold text-verde underline underline-offset-4 hover:text-laranja"
                    >
                      Ver página de {s.titulo.toLowerCase()}
                    </Link>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
