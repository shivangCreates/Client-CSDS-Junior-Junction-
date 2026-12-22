import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { HomeContent } from '../models/home-content';

@Injectable({ providedIn: 'root' })
export class HomeContentService {
  private readonly http = inject(HttpClient);

  readonly loadError = signal<string | null>(null);
  readonly content = toSignal(
    this.http.get<HomeContent>('/assets/data/home-content.json').pipe(
      catchError(() => {
        this.loadError.set('Home page content could not be loaded. Please refresh to try again.');
        return of(null);
      }),
    ),
    { initialValue: null },
  );
}
