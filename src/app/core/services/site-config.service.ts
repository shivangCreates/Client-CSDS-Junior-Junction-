import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { SiteConfig } from '../models/site-config';

@Injectable({ providedIn: 'root' })
export class SiteConfigService {
  private readonly http = inject(HttpClient);

  readonly config = toSignal(
    this.http.get<SiteConfig>('/assets/data/site-config.json'),
    { initialValue: null },
  );
}
