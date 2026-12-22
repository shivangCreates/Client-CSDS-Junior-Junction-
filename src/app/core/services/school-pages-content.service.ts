import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { SchoolPagesContent } from '../models/school-pages-content';

@Injectable({ providedIn: 'root' })
export class SchoolPagesContentService {
  private readonly http = inject(HttpClient);

  readonly loadError = signal<string | null>(null);
  readonly content = toSignal(
    this.http.get<SchoolPagesContent>('/assets/data/school-pages.json').pipe(
      catchError(() => {
        this.loadError.set('Page content could not be loaded. Please refresh to try again.');
        return of(null);
      }),
    ),
    { initialValue: null },
  );
}
