import { RouterOutlet } from '@angular/router';
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Header } from './components/header/header';
import { Sidebar } from './components/sidebar/sidebar';
import { Footer } from './components/footer/footer';
import { SidebarService } from './services/sidebar.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Header,
    Sidebar,
    Footer,
    CommonModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('lightcow-manual');

  constructor(public sidebarService: SidebarService) {}
}