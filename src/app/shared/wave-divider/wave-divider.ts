import { Component, Input } from '@angular/core';

export type WaveTone = 'white' | 'tint' | 'cream';

@Component({
  selector: 'app-wave-divider',
  standalone: true,
  templateUrl: './wave-divider.html',
  styleUrl: './wave-divider.scss',
})
export class WaveDividerComponent {
  @Input() tone: WaveTone = 'white';
}
