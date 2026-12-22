import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SiteConfigService } from '../../core/services/site-config.service';
import { SchoolPagesContentService } from '../../core/services/school-pages-content.service';
import { SeoService } from '../../core/services/seo.service';
import { ScrollRevealDirective } from '../../shared/scroll-reveal/scroll-reveal.directive';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [ReactiveFormsModule, ScrollRevealDirective],
  templateUrl: './contact.html',
})
export class ContactPage {
  private readonly pages = inject(SchoolPagesContentService);
  private readonly siteConfig = inject(SiteConfigService);
  readonly content = this.pages.content;
  readonly loadError = this.pages.loadError;
  readonly config = this.siteConfig.config;
  readonly whatsappDraft = signal<string | null>(null);

  readonly form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(80)],
    }),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)],
    }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.email] }),
    message: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(500)],
    }),
  });

  constructor() {
    inject(SeoService).setPage(
      'Contact Our School in Aliganj',
      'Contact CSDS Junior Junction in Aliganj, Lucknow, or find us at SP-19, Sector C, Chetan Vihar. Call 63067 82014 to arrange a visit.',
      '/contact',
    );
  }

  prepareWhatsAppMessage(): void {
    this.whatsappDraft.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const config = this.config();
    if (!config) {
      return;
    }

    const number = config.whatsappNumber.replace(/\D/g, '');
    if (!number) {
      return;
    }

    const details = this.form.getRawValue();
    const message = [
      `Hello ${config.schoolName},`,
      `My name is ${details.name}.`,
      `Phone: ${details.phone}`,
      details.email ? `Email: ${details.email}` : '',
      `Message: ${details.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    this.whatsappDraft.set(`https://wa.me/${number}?text=${encodeURIComponent(message)}`);
  }
}
