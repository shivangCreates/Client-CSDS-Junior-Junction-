import { Component, HostListener, inject, signal } from '@angular/core';
import { SiteConfigService } from '../../core/services/site-config.service';

@Component({
  selector: 'app-floating-buttons',
  standalone: true,
  templateUrl: './floating-buttons.html',
  styleUrl: './floating-buttons.scss',
})
export class FloatingButtonsComponent {
  readonly config = inject(SiteConfigService).config;
  readonly showScrollTop = signal(false);

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showScrollTop.set(window.scrollY > 360);
  }

  get whatsappUrl(): string {
    const number = this.config()?.whatsappNumber.replace(/\D/g, '') ?? '';
    return `https://wa.me/${number}`;
  }

  scrollToTop(): void {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
  }
}
