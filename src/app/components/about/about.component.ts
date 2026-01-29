import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  highlights = [
    {
      icon: 'fa-medal',
      title: 'Excelência Técnica',
      description: 'Equipe especializada com certificações reconhecidas internacionalmente e formação contínua'
    },
    {
      icon: 'fa-shield-alt',
      title: 'Segurança Total',
      description: 'Conformidade integral com NR-10, NR-33, NR-35, NORMAM e normas PETROBRAS'
    },
    {
      icon: 'fa-handshake',
      title: 'Compromisso com Resultados',
      description: 'Foco absoluto na entrega de soluções eficientes e no sucesso dos projetos'
    }
  ];
}
