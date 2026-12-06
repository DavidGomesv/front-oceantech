import Image from 'next/image';
import { clientes, projetos } from '@/lib/content';

// Cada foto tem posição e deslocamento próprios para o mosaico não virar uma grade uniforme.
const layout = [
  { coluna: 'md:col-span-5', desloca: '' },
  { coluna: 'md:col-span-4', desloca: 'md:mt-24' },
  { coluna: 'md:col-span-3', desloca: 'md:mt-48' },
  { coluna: 'md:col-span-3', desloca: '' },
  { coluna: 'md:col-span-4', desloca: 'md:mt-24' },
  { coluna: 'md:col-span-5', desloca: 'md:mt-8' },
];

export function Projetos() {
  return (
    <section id="projetos" aria-labelledby="titulo-projetos" className="mx-auto max-w-[90rem] px-5 py-20 md:px-10 md:py-32">
      <h2 id="titulo-projetos" className="display max-w-3xl text-[clamp(2.5rem,6vw,5.5rem)]">
        Trabalho em campo, do convés à oficina
      </h2>

      <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-12 md:pb-12">
        {projetos.map((p, i) => (
          <li key={p.imagem} className={`${layout[i].coluna} ${layout[i].desloca}`}>
            <figure>
              <div className="foto-zoom relative aspect-[3/4] overflow-hidden bg-casco">
                <Image src={p.imagem} alt={p.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-3">
                <span className="block text-sm font-bold text-verde">{p.categoria}</span>
                <span className="block max-w-sm text-grafite">{p.titulo}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-casco/25 pt-8">
        <p className="font-bold">Quem já contou com a gente</p>
        {clientes.map((c) => (
          <Image key={c.nome} src={c.logo} alt={c.nome} width={160} height={64} className="h-16 w-auto object-contain mix-blend-multiply grayscale" />
        ))}
      </div>
    </section>
  );
}
