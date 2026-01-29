import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmailService, ContactForm } from '../../services/email.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  formData: ContactForm = {
    name: '',
    company: '',
    phone: '',
    email: '',
    message: ''
  };

  isSubmitting = signal(false);
  showSuccess = signal(false);
  showError = signal(false);

  constructor(private emailService: EmailService) {}

  async onSubmit() {
    if (this.isSubmitting()) return;
    
    this.isSubmitting.set(true);
    this.showError.set(false);

    try {
      const success = await this.emailService.sendContactEmail(this.formData);
      
      if (success) {
        this.showSuccess.set(true);
        this.resetForm();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          this.showSuccess.set(false);
        }, 5000);
      } else {
        this.showError.set(true);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      this.showError.set(true);
    } finally {
      this.isSubmitting.set(false);
    }
  }

  resetForm() {
    this.formData = {
      name: '',
      company: '',
      phone: '',
      email: '',
      message: ''
    };
  }

  contactInfo = {
    phone: '(79) 99913-5228',
    email: 'contato@oceantechse.com',
    whatsapp: 'https://wa.me/5579999135228',
    address: 'Aracaju, SE - Brasil'
  };
}
