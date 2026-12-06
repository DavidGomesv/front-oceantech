import { SITE, whatsappHref } from '@/lib/site';

export function Contato() {
  return (
    <section id="contato" aria-labelledby="titulo-contato" className="bg-verde text-nevoa">
      <div className="mx-auto max-w-[90rem] px-5 py-20 md:px-10 md:py-32">
        <h2 id="titulo-contato" className="display max-w-5xl text-[clamp(2.75rem,8vw,8rem)]">
          Vamos conversar sobre a sua operação.
        </h2>
        <p className="mt-6 max-w-xl text-lg text-nevoa/90 md:text-xl">
          Conte o que precisa e a equipe responde com um caminho técnico e um orçamento.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-primario">
            Falar pelo WhatsApp
          </a>
          <a href={`mailto:${SITE.email}`} className="btn btn-contorno">
            Enviar e-mail
          </a>
        </div>

        <dl className="mt-16 grid gap-8 border-t border-nevoa/25 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-sm text-nevoa/70">Telefone</dt>
            <dd>
              <a href={SITE.telefoneHref} className="text-xl font-bold hover:text-laranja">
                {SITE.telefone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-nevoa/70">E-mail</dt>
            <dd>
              <a href={`mailto:${SITE.email}`} className="text-xl font-bold hover:text-laranja">
                {SITE.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-nevoa/70">Instagram</dt>
            <dd>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="text-xl font-bold hover:text-laranja">
                @oceantech_se
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-nevoa/70">Base</dt>
            <dd className="text-xl font-bold">{SITE.local}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
