import { Component, inject } from '@angular/core';
import { SiteConfigService } from '../../core/services/site-config.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  templateUrl: './topbar.html',
  styleUrl: './topbar.scss',
})
export class TopbarComponent {
  readonly config = inject(SiteConfigService).config;

  get whatsappUrl(): string {
    const number = this.config()?.whatsappNumber.replace(/\D/g, '') ?? '';
    return `https://wa.me/${number}`;
  }
}
