import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SchoolPagesContentService } from '../../core/services/school-pages-content.service';
import { SeoService } from '../../core/services/seo.service';
import { ScrollRevealDirective } from '../../shared/scroll-reveal/scroll-reveal.directive';

@Component({
  selector: 'app-facilities-page',
  standalone: true,
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './facilities.html',
})
export class FacilitiesPage {
  private readonly pages = inject(SchoolPagesContentService);
  readonly content = this.pages.content;
  readonly loadError = this.pages.loadError;

  constructor() {
    inject(SeoService).setPage(
      'Preschool Facilities in Aliganj',
      'Explore the learning spaces, care practices and facilities at CSDS Junior Junction preschool in Aliganj, Lucknow.',
      '/facilities',
    );
  }
}
