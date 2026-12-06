import { certificacoes } from '@/lib/content';

export function Certificacoes() {
  return (
    <section aria-label="Normas atendidas" className="bg-laranja text-casco">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-3 px-5 py-6 md:flex-row md:items-baseline md:gap-10 md:px-10">
        <p className="font-bold md:w-48 md:flex-none">Atuamos conforme</p>
        <ul className="display flex flex-wrap gap-x-8 gap-y-1 text-[clamp(1.75rem,4vw,3rem)]">
          {certificacoes.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
