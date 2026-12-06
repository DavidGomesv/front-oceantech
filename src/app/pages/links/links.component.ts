import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

interface BioLink {
  label: string;
  description: string;
  icon: string;
  /** Link externo (WhatsApp, e-mail, mapa...) */
  href?: string;
  /** Rota interna do site + âncora da seção */
  route?: string;
  fragment?: string;
  highlight?: boolean;
}

const WHATSAPP_NUMBER = '5579999135228';
const WHATSAPP_MESSAGE =
  'Olá! Vim pelo Instagram da OCEANTECH e gostaria de solicitar um orçamento.';

@Component({
  selector: 'app-links',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './links.component.html',
  styleUrl: './links.component.scss'
})
export class LinksComponent implements OnInit {
  private title = inject(Title);
  private meta = inject(Meta);

  readonly currentYear = new Date().getFullYear();

  readonly links: BioLink[] = [
    {
      label: 'Solicite um orçamento',
      description: 'Fale agora com nossa equipe no WhatsApp',
      icon: 'fab fa-whatsapp',
      href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
      highlight: true
    },
    {
      label: 'Site oficial',
      description: 'Conheça a OCEANTECH',
      icon: 'fas fa-globe',
      route: '/'
    },
    {
      label: 'Nossos serviços',
      description: 'Elétrica, automação, mecânica, preditiva e mais',
      icon: 'fas fa-cogs',
      route: '/',
      fragment: 'services'
    },
    {
      label: 'Projetos realizados',
      description: 'Veja alguns dos nossos trabalhos',
      icon: 'fas fa-ship',
      route: '/',
      fragment: 'projects'
    },
    {
      label: 'Envie um e-mail',
      description: 'contato@oceantechse.com',
      icon: 'fas fa-envelope',
      href: 'mailto:contato@oceantechse.com?subject=Contato%20via%20Instagram'
    },
    {
      label: 'Ligue para nós',
      description: '(79) 99913-5228',
      icon: 'fas fa-phone',
      href: `tel:+${WHATSAPP_NUMBER}`
    },
    {
      label: 'Localização',
      description: 'Aracaju, SE - Brasil',
      icon: 'fas fa-map-marker-alt',
      href: 'https://www.google.com/maps/search/?api=1&query=Aracaju%2C%20SE'
    }
  ];

  ngOnInit(): void {
    this.title.setTitle('OCEANTECH | Links');
    this.meta.updateTag({
      name: 'description',
      content:
        'Links oficiais da OCEANTECH Service & Engineering: WhatsApp, site, serviços, projetos e contato.'
    });
  }

  isExternal(link: BioLink): boolean {
    return !!link.href && link.href.startsWith('http');
  }
}
