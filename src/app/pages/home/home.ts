import {
  AfterViewChecked,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { A11y, Navigation, Pagination } from 'swiper/modules';
import Swiper from 'swiper';
import { HomeContentService } from '../../core/services/home-content.service';
import { SeoService } from '../../core/services/seo.service';
import { WaveDividerComponent } from '../../shared/wave-divider/wave-divider';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [NgOptimizedImage, RouterLink, WaveDividerComponent],
  templateUrl: './home.html',
})
export class HomePage implements AfterViewChecked, OnDestroy {
  private readonly homeContent = inject(HomeContentService);
  readonly content = this.homeContent.content;
  readonly loadError = this.homeContent.loadError;
  readonly openFaqIndex = signal<number | null>(0);

  @ViewChild('heroScene') private heroScene?: ElementRef<HTMLElement>;
  @ViewChild('testimonialSwiper') private testimonialSwiperElement?: ElementRef<HTMLElement>;
  @ViewChild('testimonialPrev') private testimonialPrev?: ElementRef<HTMLButtonElement>;
  @ViewChild('testimonialNext') private testimonialNext?: ElementRef<HTMLButtonElement>;
  @ViewChild('testimonialPagination') private testimonialPagination?: ElementRef<HTMLElement>;

  private revealObserver?: IntersectionObserver;
  private counterObserver?: IntersectionObserver;
  private testimonialSwiper?: Swiper;
  private initialized = false;
  private pointerFrame = 0;
  private counterFrames = new Set<number>();
  private prefersReducedMotion = false;
  private pointerX = 0;
  private pointerY = 0;

  constructor() {
    inject(SeoService).setPage(
      'Preschool in Aliganj, Lucknow',
      'CSDS Junior Junction is a preschool in Aliganj, Lucknow, offering Playgroup, Nursery, Junior KG, Senior KG, Day Care and evening Homework Club classes.',
      '/',
    );
  }

  ngAfterViewChecked(): void {
    if (this.initialized || !this.content()) {
      return;
    }

    this.initialized = true;
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.initializeCarousels();
    this.initializeScrollAnimations();
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
    this.counterObserver?.disconnect();
    this.testimonialSwiper?.destroy(true, true);
    cancelAnimationFrame(this.pointerFrame);
    this.counterFrames.forEach((frame) => cancelAnimationFrame(frame));
  }

  toggleFaq(index: number): void {
    this.openFaqIndex.update((openIndex) => (openIndex === index ? null : index));
  }

  @HostListener('document:pointermove', ['$event'])
  onPointerMove(event: PointerEvent): void {
    if (
      this.prefersReducedMotion ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      !this.heroScene
    ) {
      return;
    }

    const bounds = this.heroScene.nativeElement.getBoundingClientRect();
    this.pointerX = Math.max(-12, Math.min(12, ((event.clientX - bounds.left) / bounds.width - 0.5) * 24));
    this.pointerY = Math.max(-12, Math.min(12, ((event.clientY - bounds.top) / bounds.height - 0.5) * 24));
    if (!this.pointerFrame) {
      this.pointerFrame = requestAnimationFrame(() => {
        this.heroScene?.nativeElement.style.setProperty('--parallax-x', `${this.pointerX}px`);
        this.heroScene?.nativeElement.style.setProperty('--parallax-y', `${this.pointerY}px`);
        this.pointerFrame = 0;
      });
    }
  }

  resetParallax(): void {
    if (!this.heroScene || this.prefersReducedMotion) {
      return;
    }

    this.pointerX = 0;
    this.pointerY = 0;
    if (this.pointerFrame) {
      cancelAnimationFrame(this.pointerFrame);
    }
    this.pointerFrame = requestAnimationFrame(() => {
      this.heroScene?.nativeElement.style.setProperty('--parallax-x', '0px');
      this.heroScene?.nativeElement.style.setProperty('--parallax-y', '0px');
      this.pointerFrame = 0;
    });
  }

  private initializeCarousels(): void {
    if (
      this.testimonialSwiperElement &&
      this.testimonialPrev &&
      this.testimonialNext &&
      this.testimonialPagination
    ) {
      this.testimonialSwiper = new Swiper(this.testimonialSwiperElement.nativeElement, {
        modules: [A11y, Navigation, Pagination],
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        speed: this.prefersReducedMotion ? 0 : 450,
        navigation: {
          prevEl: this.testimonialPrev.nativeElement,
          nextEl: this.testimonialNext.nativeElement,
        },
        pagination: {
          el: this.testimonialPagination.nativeElement,
          clickable: true,
        },
        a11y: {
          prevSlideMessage: 'Previous parent note',
          nextSlideMessage: 'Next parent note',
        },
      });
    }
  }

  private initializeScrollAnimations(): void {
    const root = this.heroScene?.nativeElement.closest('.home-page');
    if (!root || !('IntersectionObserver' in window)) {
      root?.querySelectorAll<HTMLElement>('.home-reveal').forEach((element) => {
        element.classList.add('is-visible');
      });
      root?.querySelectorAll<HTMLElement>('[data-counter-target]').forEach((element) => {
        element.textContent = `${element.dataset['counterTarget']}${element.dataset['counterSuffix'] ?? ''}`;
      });
      return;
    }

    this.revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -48px 0px', threshold: 0.08 },
    );

    root.querySelectorAll<HTMLElement>('.home-reveal').forEach((element) => {
      this.revealObserver?.observe(element);
    });

    this.counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.animateCounter(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 },
    );

    root.querySelectorAll<HTMLElement>('[data-counter-target]').forEach((element) => {
      this.counterObserver?.observe(element);
    });
  }

  private animateCounter(element: HTMLElement): void {
    const target = Number(element.dataset['counterTarget']);
    const suffix = element.dataset['counterSuffix'] ?? '';

    if (this.prefersReducedMotion || !Number.isFinite(target)) {
      element.textContent = `${target}${suffix}`;
      return;
    }

    const startTime = performance.now();
    const duration = 1200;
    const update = (now: number): void => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = `${Math.round(target * eased)}${suffix}`;

      if (progress < 1) {
        const frame = requestAnimationFrame(update);
        this.counterFrames.add(frame);
      }
    };

    const frame = requestAnimationFrame(update);
    this.counterFrames.add(frame);
  }
}
