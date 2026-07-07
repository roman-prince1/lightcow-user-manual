import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SidebarService {
  isOpen = signal(false); // starts closed

  toggle() {
    this.isOpen.set(!this.isOpen());
  }
}