import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pillars',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pillars.component.html',
  styleUrl: './pillars.component.scss'
})
export class PillarsComponent {
  pillars = [
    {
      icon: 'fa-hard-hat',
      title: 'Segurança Operacional',
      description: 'Protocolos rigorosos em conformidade com NR-10, NR-33, NR-35 e normas PETROBRAS. A segurança é nossa prioridade absoluta em cada operação.'
    },
    {
      icon: 'fa-award',
      title: 'Qualidade Técnica',
      description: 'Equipe certificada e processos padronizados que garantem entregas com excelência. Utilizamos metodologias e equipamentos de última geração.'
    },
    {
      icon: 'fa-clock',
      title: 'Confiabilidade Operacional',
      description: 'Metodologia estruturada que garante entregas pontuais e dentro das especificações técnicas. Processos sistematizados para máxima previsibilidade.'
    },
    {
      icon: 'fa-tachometer-alt',
      title: 'Eficiência',
      description: 'Otimização de recursos e processos para maximizar resultados. Soluções inteligentes que reduzem custos e aumentam a produtividade.'
    },
    {
      icon: 'fa-users',
      title: 'Compromisso com o Cliente',
      description: 'Parceria genuína focada em resultados. Entendemos as necessidades específicas de cada cliente e entregamos soluções sob medida.'
    }
  ];
}
