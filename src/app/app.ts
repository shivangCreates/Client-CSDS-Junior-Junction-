import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './shared/footer/footer';
import { FloatingButtonsComponent } from './shared/floating-buttons/floating-buttons';
import { NavbarComponent } from './shared/navbar/navbar';
import { PreloaderComponent } from './shared/preloader/preloader';
import { TopbarComponent } from './shared/topbar/topbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    TopbarComponent,
    NavbarComponent,
    FooterComponent,
    FloatingButtonsComponent,
    PreloaderComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
