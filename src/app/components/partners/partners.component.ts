import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-partners',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './partners.component.html',
  styleUrl: './partners.component.scss'
})
export class PartnersComponent {
  // Placeholder for partner logos
  // Add partner logos to /assets/partners folder
  partners = [
    { name: 'Parceiro 1', logo: '' },
    { name: 'Parceiro 2', logo: '' },
    { name: 'Parceiro 3', logo: '' },
    { name: 'Parceiro 4', logo: '' },
    { name: 'Parceiro 5', logo: '' },
    { name: 'Parceiro 6', logo: '' }
  ];
}
