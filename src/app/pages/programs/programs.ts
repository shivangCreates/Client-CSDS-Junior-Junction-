import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SchoolPagesContentService } from '../../core/services/school-pages-content.service';
import { SeoService } from '../../core/services/seo.service';
import { SiteConfigService } from '../../core/services/site-config.service';
import { ScrollRevealDirective } from '../../shared/scroll-reveal/scroll-reveal.directive';

@Component({
  selector: 'app-programs-page',
  standalone: true,
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './programs.html',
})
export class ProgramsPage {
  private readonly pages = inject(SchoolPagesContentService);
  readonly content = this.pages.content;
  readonly loadError = this.pages.loadError;
  readonly siteConfig = inject(SiteConfigService).config;
  readonly selectedProgramId = signal('playgroup');
  readonly selectedProgram = computed(
    () => this.content()?.programs.items.find((program) => program.id === this.selectedProgramId()) ?? null,
  );

  constructor() {
    inject(SeoService).setPage(
      'Programs',
      'Explore Playgroup, Nursery, Junior KG, Senior KG and Day Care at CSDS Junior Junction.',
      '/programs',
    );
  }

  selectProgram(id: string): void {
    this.selectedProgramId.set(id);
  }
}
