import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-not-found-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './not-found.html',
})
export class NotFoundPage {
  constructor() {
    inject(SeoService).setPage(
      'Page not found',
      'This page wandered off to play. Find your way back to CSDS Junior Junction.',
      '/',
    );
  }
}
