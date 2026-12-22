import { Component, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-preloader',
  standalone: true,
  templateUrl: './preloader.html',
  styleUrl: './preloader.scss',
})
export class PreloaderComponent implements OnInit, OnDestroy {
  readonly visible = signal(true);
  private timeoutId?: number;

  ngOnInit(): void {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.timeoutId = window.setTimeout(() => this.visible.set(false), reducedMotion ? 180 : 700);
  }

  ngOnDestroy(): void {
    if (this.timeoutId !== undefined) {
      window.clearTimeout(this.timeoutId);
    }
  }
}
