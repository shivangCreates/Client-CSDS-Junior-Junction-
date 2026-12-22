import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteConfigService } from '../../core/services/site-config.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  readonly config = inject(SiteConfigService).config;
  readonly year = new Date().getFullYear();

  readonly quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Why Us', path: '/why-us' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Admissions', path: '/admissions' },
    { label: 'Contact', path: '/contact' },
  ];

  get whatsappUrl(): string {
    const number = this.config()?.whatsappNumber.replace(/\D/g, '') ?? '';
    return `https://wa.me/${number}`;
  }
}
