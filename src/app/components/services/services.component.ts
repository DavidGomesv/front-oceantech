import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  services = [
    {
      icon: 'fa-bolt',
      title: 'Elétrica Naval e Offshore',
      description: 'Instalação, manutenção e reparo de sistemas elétricos em embarcações e plataformas. Atuação em painéis de média e baixa tensão, iluminação, cabeamento e sistemas de potência.',
      highlights: ['Painéis elétricos', 'Sistemas de potência', 'Iluminação naval']
    },
    {
      icon: 'fa-microchip',
      title: 'Eletrônica e Automação',
      description: 'Projetos e manutenção de sistemas automatizados, CLPs, IHMs e instrumentação industrial. Soluções de automação que otimizam processos e aumentam a eficiência operacional.',
      highlights: ['CLPs e IHMs', 'Instrumentação', 'Sistemas SCADA']
    },
    {
      icon: 'fa-network-wired',
      title: 'Fibra Óptica e Redes',
      description: 'Infraestrutura de telecomunicações e redes de dados para ambientes offshore e industriais. Fusão de fibra óptica, cabeamento estruturado e sistemas de comunicação.',
      highlights: ['Fusão de fibra', 'Redes estruturadas', 'Telecomunicações']
    },
    {
      icon: 'fa-cogs',
      title: 'Mecânica Industrial',
      description: 'Serviços de manutenção mecânica preventiva e corretiva em equipamentos rotativos, bombas, compressores e sistemas hidráulicos. Excelência em alinhamento e balanceamento.',
      highlights: ['Equipamentos rotativos', 'Sistemas hidráulicos', 'Alinhamento']
    },
    {
      icon: 'fa-snowflake',
      title: 'Refrigeração',
      description: 'Manutenção e instalação de sistemas de refrigeração industrial e naval. Climatização de ambientes, câmaras frias e sistemas de ar condicionado de grande porte.',
      highlights: ['HVAC industrial', 'Câmaras frigoríficas', 'Climatização']
    },
    {
      icon: 'fa-hammer',
      title: 'Caldeiraria e Estruturas',
      description: 'Fabricação e montagem de estruturas metálicas, tubulações industriais e caldeiraria pesada. Projetos sob medida para atender às demandas mais exigentes do setor.',
      highlights: ['Estruturas metálicas', 'Tubulações', 'Caldeiraria pesada']
    },
    {
      icon: 'fa-fire',
      title: 'Soldagem Especializada',
      description: 'Serviços de soldagem com processos TIG, MIG, eletrodo revestido e soldagem subaqutica. Soldadores qualificados conforme normas internacionais e ASME.',
      highlights: ['TIG/MIG', 'Soldagem subaqutica', 'Qualificação ASME']
    },
    {
      icon: 'fa-ruler-combined',
      title: 'Usinagem de Precisão',
      description: 'Serviços de usinagem convencional e CNC para fabricação e recuperação de peças. Tornos, fresadoras e retificas operados por profissionais especializados.',
      highlights: ['CNC', 'Tornearia', 'Fresamento']
    },
    {
      icon: 'fa-sync-alt',
      title: 'Reforma de Geradores e Motores',
      description: 'Recuperação completa de motores elétricos e geradores. Rebobinamento, balanceamento, troca de rolamentos e testes em bancada para garantia de qualidade.',
      highlights: ['Rebobinamento', 'Balanceamento', 'Testes em bancada']
    },
    {
      icon: 'fa-chart-line',
      title: 'Manutenção Preditiva',
      description: 'Diagnósticos avançados utilizando análise de vibração, termografia, megagem, ultrassom e endoscopia industrial. Identifique falhas antes que se tornem problemas.',
      highlights: ['Vibração', 'Termografia', 'Ultrassom', 'Endoscopia']
    },
    {
      icon: 'fa-shield-virus',
      title: 'Limpeza de Tanques (NR-33)',
      description: 'Serviços de limpeza e desgaseificação de tanques em conformidade com NR-33. Equipe treinada para espaços confinados com todos os EPIs e procedimentos de segurança.',
      highlights: ['Espaços confinados', 'Desgaseificação', 'NR-33']
    },
    {
      icon: 'fa-ship',
      title: 'Carpintaria Naval',
      description: 'Serviços especializados de carpintaria para embarcações. Reparo e construção de estruturas em madeira, acabamentos e isolamentos térmicos e acústicos.',
      highlights: ['Estruturas navais', 'Acabamentos', 'Isolamentos']
    },
    {
      icon: 'fa-compass-drafting',
      title: 'Consultoria Naval',
      description: 'Assessoria técnica especializada em projetos navais e offshore. Elaboração de laudos, pareceres técnicos e acompanhamento de vistorias junto a sociedades classificadoras.',
      highlights: ['Laudos técnicos', 'Vistorias', 'Classificação']
    }
  ];

  activeService: number | null = null;

  toggleService(index: number) {
    this.activeService = this.activeService === index ? null : index;
  }
}
