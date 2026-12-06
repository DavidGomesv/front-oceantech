export const SITE = {
  nome: 'OCEANTECH',
  assinatura: 'Service & Engineering',
  url: 'https://www.oceantechse.com',
  email: 'contato@oceantechse.com',
  telefone: '(79) 99913-5228',
  telefoneHref: 'tel:+5579999135228',
  whatsappNumero: '5579999135228',
  local: 'Aracaju, SE',
  instagram: 'https://www.instagram.com/oceantech_se/',
} as const;

export function whatsappHref(mensagem?: string) {
  const base = `https://wa.me/${SITE.whatsappNumero}`;
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base;
}
