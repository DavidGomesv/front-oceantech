import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  // Placeholder structure for projects gallery
  // Images should be added to /assets/projects folder
  projects = [
    {
      image: 'assets/projects/eletrica.jpg',
      title: 'Manutenção Elétrica Offshore',
      category: 'Elétrica Naval'
    },
    {
      image: 'assets/projects/automacao.jpg',
      title: 'Automação Industrial',
      category: 'Automação'
    },
    {
      image: 'assets/projects/soldagem.jpg',
      title: 'Soldagem Especializada',
      category: 'Soldagem'
    },
    {
      image: 'assets/projects/caldeiraria.jpg',
      title: 'Caldeiraria Naval',
      category: 'Caldeiraria'
    },
    {
      image: 'assets/projects/bobina.jpg',
      title: 'Plataforma Offshore',
      category: 'Mecânica'
    },
    {
      image: 'assets/projects/preditiva.jpg',
      title: 'Manutenção Preditiva',
      category: 'Preditiva'
    }
  ];
}
