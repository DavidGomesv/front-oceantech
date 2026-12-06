import Image from 'next/image';
import { whatsappHref } from '@/lib/site';

export function Hero() {
  return (
    <section aria-labelledby="titulo-hero" className="grid bg-verde text-nevoa md:min-h-[calc(100svh-4rem)] md:grid-cols-12">
      <div className="hero-entrada flex flex-col justify-end px-5 py-12 md:col-span-6 md:px-10 md:py-16 lg:px-14">
        <h1 id="titulo-hero" className="display text-[clamp(3rem,6.2vw,7rem)]">
          Engenharia técnica para o offshore, o naval e a indústria.
        </h1>
        <p className="mt-6 max-w-[34rem] text-lg text-nevoa/90 md:text-xl">
          Soluções integradas de elétrica, automação, mecânica e manutenção para as operadoras de óleo, gás e energia, com
          base em Aracaju (SE). Equipe 100% certificada, em conformidade com as NRs.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-primario">
            Pedir orçamento no WhatsApp
          </a>
          <a href="#servicos" className="btn btn-contorno">
            Ver o que fazemos
          </a>
        </div>
      </div>

      <div className="relative order-first h-[56svh] md:order-none md:col-span-6 md:h-auto">
        <Image
          src="/img/capa.jpg"
          alt="Dois técnicos da Oceantech de macacão laranja diante do casco do rebocador HOS Brass Ring"
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-[56%_60%]"
        />
      </div>
    </section>
  );
}
