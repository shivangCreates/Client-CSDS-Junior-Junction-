import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SiteConfigService } from '../../core/services/site-config.service';
import { EnquiryModalComponent } from '../enquiry-modal/enquiry-modal';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, EnquiryModalComponent],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent {
  readonly config = inject(SiteConfigService).config;
  readonly isScrolled = signal(false);
  readonly isMenuOpen = signal(false);
  readonly isEnquiryOpen = signal(false);

  readonly links = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Programs', path: '/programs' },
    { label: 'Why Us', path: '/why-us' },
    { label: 'Facilities', path: '/facilities' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Events', path: '/events' },
    { label: 'Admissions', path: '/admissions' },
    { label: 'Contact', path: '/contact' },
  ];

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 24);
  }

  @HostListener('document:keydown.escape')
  closeMenuOnEscape(): void {
    this.isMenuOpen.set(false);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  openEnquiry(): void {
    this.closeMenu();
    this.isEnquiryOpen.set(true);
  }

  closeEnquiry(): void {
    this.isEnquiryOpen.set(false);
  }

  toggleMenu(): void {
    this.isMenuOpen.update((isOpen) => !isOpen);
  }
}
