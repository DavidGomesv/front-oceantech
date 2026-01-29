import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';

export interface ContactForm {
  name: string;
  company: string;
  phone: string;
  email: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmailService {
  // EmailJS Configuration
  private readonly SERVICE_ID = 'service_umjhu7r';
  private readonly TEMPLATE_ID = 'template_txh7vwk';
  private readonly PUBLIC_KEY = 'QbswSpJ5rmTsbh3EB';

  constructor() {
    // Initialize EmailJS
    emailjs.init(this.PUBLIC_KEY);
  }

  /**
   * Formata o número de telefone para incluir código do país
   * Se não tiver código do país, assume Brasil (+55)
   */
  private formatPhoneNumber(phone: string): string {
    // Remove espaços, parênteses, hífens e outros caracteres especiais
    let cleanPhone = phone.replace(/[\s\-\(\)\.]/g, '');
    
    // Se já começar com +, mantém como está
    if (cleanPhone.startsWith('+')) {
      return cleanPhone;
    }
    
    // Se começar com 00 (formato internacional alternativo)
    if (cleanPhone.startsWith('00')) {
      return '+' + cleanPhone.substring(2);
    }
    
    // Se tiver mais de 11 dígitos, provavelmente já tem código do país
    // Códigos comuns: 1 (EUA/Canadá), 44 (Reino Unido), 49 (Alemanha), etc.
    if (cleanPhone.length > 11) {
      // Verifica se pode ser um código de país válido no início
      const possibleCountryCode = cleanPhone.substring(0, 2);
      if (['1', '7', '20', '27', '30', '31', '32', '33', '34', '36', '39', '40', '41', '43', '44', '45', '46', '47', '48', '49', '51', '52', '53', '54', '56', '57', '58', '60', '61', '62', '63', '64', '65', '66', '81', '82', '84', '86', '90', '91', '92', '93', '94', '95', '98'].includes(possibleCountryCode)) {
        return '+' + cleanPhone;
      }
    }
    
    // Se começar com 55 e tiver 13 dígitos no total, provavelmente já tem o código do Brasil
    if (cleanPhone.startsWith('55') && cleanPhone.length === 13) {
      return '+' + cleanPhone;
    }
    
    // Caso padrão: assume número brasileiro e adiciona +55
    return '+55' + cleanPhone;
  }

  async sendContactEmail(formData: ContactForm): Promise<boolean> {
    try {
      // Formatar o número de telefone
      const formattedPhone = this.formatPhoneNumber(formData.phone);
      
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        from_phone: formattedPhone,
        from_company: formData.company,
        message: formData.message,
        to_name: 'OCEANTECH Service & Engineering',
      };

      const response = await emailjs.send(
        this.SERVICE_ID,
        this.TEMPLATE_ID,
        templateParams
      );

      console.log('Email sent successfully:', response);
      return true;
    } catch (error) {
      console.error('Failed to send email:', error);
      return false;
    }
  }
}
