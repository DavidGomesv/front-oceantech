import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss'
})
export class ClientsComponent {
  // Lista de logos dos clientes - adicione os nomes dos arquivos aqui
  // Os arquivos devem estar em /public/clients/
  private clientLogos = [
    'Hornbeck_Offshore.jpg'
  ];

  clients = this.clientLogos.map(logo => {
    const name = this.extractClientName(logo);
    return {
      name,
      logo: `clients/${logo}`
    };
  });

  private extractClientName(filename: string): string {
    // Remove a extensão e substitui underscores/hífens por espaços
    return filename
      .replace(/\.(jpg|jpeg|png|svg|webp|avif|svg\.png)$/i, '')
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase())
      .replace(/Logo$/i, '').trim();
  }
}
