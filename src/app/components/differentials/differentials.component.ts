import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-differentials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './differentials.component.html',
  styleUrl: './differentials.component.scss'
})
export class DifferentialsComponent {
  differentials = [
    {
      icon: 'fa-layer-group',
      title: 'Atuação Multidisciplinar Integrada',
      description: 'Oferecemos soluções completas que integram diferentes especialidades técnicas, reduzindo a necessidade de múltiplos fornecedores e simplificando a gestão de projetos.'
    },
    {
      icon: 'fa-anchor',
      title: 'Especialização Offshore e Naval',
      description: 'Conhecimento técnico especializado dos desafios e requisitos específicos de operações marítimas e plataformas de produção, adquirido através da experiência prévia de nossa equipe.'
    },
    {
      icon: 'fa-file-certificate',
      title: 'Conformidade com Normas NR, NORMAM e PETROBRAS',
      description: 'Processos e procedimentos alinhados às mais rigorosas normas do setor, garantindo segurança, qualidade e aceitação por parte das principais operadoras.'
    },
    {
      icon: 'fa-sliders-h',
      title: 'Flexibilidade Operacional',
      description: 'Capacidade de mobilização rápida e adaptação às necessidades específicas de cada projeto, seja em manutenções programadas ou atendimentos emergenciais.'
    },
    {
      icon: 'fa-calendar-check',
      title: 'Compromisso com Prazos',
      description: 'Compreendemos o impacto crítico de paradas não programadas. Nossa metodologia de trabalho prioriza planejamento rigoroso e execução pontual de cronogramas.'
    },
    {
      icon: 'fa-headset',
      title: 'Suporte Técnico Especializado',
      description: 'Equipe técnica qualificada disponível para suporte contínuo, garantindo respostas ágeis e soluções eficientes para qualquer demanda operacional.'
    }
  ];
}
