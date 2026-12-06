import { diferenciais, pilares } from '@/lib/content';

export function Metodo() {
  return (
    <>
      <section aria-labelledby="titulo-pilares" className="mx-auto max-w-[90rem] px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-10 md:grid-cols-12 md:gap-10">
          <h2 id="titulo-pilares" className="display text-[clamp(2.5rem,5.5vw,5rem)] md:col-span-4">
            Como trabalhamos
          </h2>
          <dl className="md:col-span-8">
            {pilares.map((p) => (
              <div key={p.titulo} className="grid gap-2 border-t border-casco/25 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-10">
                <dt className="display text-3xl text-verde">{p.titulo}</dt>
                <dd className="max-w-xl">{p.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="titulo-diferenciais" className="bg-casco text-nevoa">
        <div className="mx-auto max-w-[90rem] px-5 py-20 md:px-10 md:py-28">
          <h2 id="titulo-diferenciais" className="display max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)]">
            Por que escolher a OCEANTECH
          </h2>
          <ul className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {diferenciais.map((d) => (
              <li key={d.titulo} className="border-t-2 border-laranja pt-5">
                <h3 className="display text-3xl">{d.titulo}</h3>
                <p className="mt-3 text-aco">{d.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
