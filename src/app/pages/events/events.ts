import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { SchoolPagesContentService } from '../../core/services/school-pages-content.service';
import { SeoService } from '../../core/services/seo.service';
import { ScrollRevealDirective } from '../../shared/scroll-reveal/scroll-reveal.directive';

type EventStatus = 'upcoming' | 'past';

@Component({
  selector: 'app-events-page',
  standalone: true,
  imports: [DatePipe, ScrollRevealDirective],
  templateUrl: './events.html',
})
export class EventsPage {
  private readonly pages = inject(SchoolPagesContentService);
  readonly content = this.pages.content;
  readonly loadError = this.pages.loadError;
  readonly selectedTab = signal<EventStatus>('upcoming');
  readonly visibleEvents = computed(() => {
    const events = this.content()?.events.items ?? [];
    return events.filter((event) => event.status === this.selectedTab());
  });

  constructor() {
    inject(SeoService).setPage(
      'Events at Our Preschool',
      'See upcoming school events and past celebrations at CSDS Junior Junction in Aliganj, Lucknow.',
      '/events',
    );
  }

  selectTab(tab: EventStatus): void {
    this.selectedTab.set(tab);
  }
}
