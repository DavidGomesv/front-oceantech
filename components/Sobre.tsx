import Image from 'next/image';

export function Sobre() {
  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="mx-auto max-w-[90rem] px-5 py-20 md:px-10 md:py-32">
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <h2 id="titulo-sobre" className="display text-[clamp(2.5rem,6vw,5.5rem)]">
            Engenharia de alta complexidade, com a segurança na frente de tudo.
          </h2>
          <div className="mt-10 grid gap-6 md:max-w-[44rem]">
            <p className="text-xl leading-relaxed">
              A OCEANTECH Service &amp; Engineering é uma empresa de engenharia especializada em soluções técnicas para os
              setores offshore, naval e industrial. Trabalhamos com excelência técnica, rigor metodológico e compromisso
              com a segurança.
            </p>
            <p>
              Nossa atuação vai da manutenção de sistemas elétricos e eletrônicos em embarcações e plataformas à
              automação industrial, à soldagem especializada e à manutenção preditiva. Desenvolvemos soluções integradas
              para as principais operadoras de óleo e gás, com foco em continuidade operacional e eficiência.
            </p>
            <p>
              O que nos diferencia é a capacidade multidisciplinar de uma equipe que combina formação técnica com
              experiência prévia em ambientes de alta exigência. Cada projeto segue uma metodologia clara, com
              transparência e foco na satisfação do cliente.
            </p>
          </div>
          <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-casco/20 pt-8">
            <div>
              <dt className="text-sm font-medium text-grafite">Experiência da gestão</dt>
              <dd className="display text-6xl text-verde">20+ anos</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-grafite">Equipe certificada</dt>
              <dd className="display text-6xl text-verde">100%</dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-5">
          <div className="foto-zoom relative aspect-[3/4] overflow-hidden bg-casco md:sticky md:top-24">
            <Image
              src="/img/projetos/eletrica.jpg"
              alt="Técnicos da Oceantech trabalhando no cabeamento de uma cabine de comando"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
