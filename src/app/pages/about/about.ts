import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SchoolPagesContentService } from '../../core/services/school-pages-content.service';
import { SeoService } from '../../core/services/seo.service';
import { ScrollRevealDirective } from '../../shared/scroll-reveal/scroll-reveal.directive';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './about.html',
})
export class AboutPage {
  private readonly pages = inject(SchoolPagesContentService);
  readonly content = this.pages.content;
  readonly loadError = this.pages.loadError;

  constructor() {
    inject(SeoService).setPage(
      'Our Preschool in Aliganj',
      'Learn about CSDS Junior Junction, our early-learning approach and caring team in Aliganj, Lucknow.',
      '/about',
    );
  }

}
