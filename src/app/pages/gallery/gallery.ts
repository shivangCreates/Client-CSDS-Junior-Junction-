import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { SchoolPagesContent } from '../../core/models/school-pages-content';
import { SchoolPagesContentService } from '../../core/services/school-pages-content.service';
import { SeoService } from '../../core/services/seo.service';
import { ScrollRevealDirective } from '../../shared/scroll-reveal/scroll-reveal.directive';

type GalleryItem = SchoolPagesContent['gallery']['items'][number];

@Component({
  selector: 'app-gallery-page',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './gallery.html',
})
export class GalleryPage {
  private readonly pages = inject(SchoolPagesContentService);
  readonly content = this.pages.content;
  readonly loadError = this.pages.loadError;
  readonly selectedCategory = signal('All');
  readonly activeImage = signal<GalleryItem | null>(null);
  readonly videoStarted = signal(false);
  readonly filteredImages = computed(() => {
    const images = this.content()?.gallery.items ?? [];
    const category = this.selectedCategory();
    return category === 'All' ? images : images.filter((image) => image.category === category);
  });
  private swipeStartX = 0;

  constructor() {
    inject(SeoService).setPage(
      'Preschool Gallery',
      'Browse classroom moments, learning spaces and celebrations at CSDS Junior Junction preschool in Aliganj, Lucknow.',
      '/gallery',
    );
  }

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
    this.activeImage.set(null);
  }

  playVideo(): void {
    this.videoStarted.set(true);
  }

  openImage(image: GalleryItem): void {
    this.activeImage.set(image);
  }

  closeImage(): void {
    this.activeImage.set(null);
  }

  moveImage(direction: -1 | 1): void {
    const images = this.filteredImages();
    if (images.length < 2) {
      return;
    }

    const index = images.findIndex((image) => image.id === this.activeImage()?.id);
    const nextIndex = (index + direction + images.length) % images.length;
    this.activeImage.set(images[nextIndex]);
  }

  onSwipeStart(event: PointerEvent): void {
    this.swipeStartX = event.clientX;
  }

  onSwipeEnd(event: PointerEvent): void {
    const distance = event.clientX - this.swipeStartX;
    if (Math.abs(distance) > 48) {
      this.moveImage(distance > 0 ? -1 : 1);
    }
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (!this.activeImage()) {
      return;
    }
    if (event.key === 'Escape') {
      this.closeImage();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.moveImage(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.moveImage(1);
    }
  }
}
