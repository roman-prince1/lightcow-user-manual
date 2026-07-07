import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarService } from '../../services/sidebar.service';
import { ApiService } from '../../services/api.service';

declare var changeLanguage: (lang: string) => void;

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatIconModule, RouterModule, CommonModule, FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  currentLang: 'en' | 'fr' = 'en';
  isDark = false;
  searchQuery = '';
  searchResults: any[] = [];
  searching = false;
  private searchTimeout: any;

  constructor(
    private sidebarService: SidebarService,
    private apiService: ApiService,
    private router: Router
  ) {}

  toggleSidebar() {
    this.sidebarService.toggle();
  }

  toggleDarkMode() {
    this.isDark = !this.isDark;
    document.body.classList.toggle('dark-mode', this.isDark);
  }

  setLanguage(lang: 'en' | 'fr') {
    this.currentLang = lang;
    if (typeof changeLanguage === 'function') {
      changeLanguage(lang === 'en' ? 'en' : 'fr');
    }
  }

  onSearchInput() {
    clearTimeout(this.searchTimeout);
    if (this.searchQuery.length < 3) {
      this.searchResults = [];
      return;
    }
    this.searchTimeout = setTimeout(() => {
      this.searching = true;
      this.apiService.search(this.searchQuery).subscribe({
        next: (results) => {
          this.searchResults = results;
          this.searching = false;
        },
        error: () => {
          this.searchResults = [];
          this.searching = false;
        }
      });
    }, 400);
  }

  onSearch() {
    if (this.searchQuery.length < 3) return;
    this.apiService.search(this.searchQuery).subscribe({
      next: (results) => { this.searchResults = results; }
    });
  }

  goToResult(result: any) {
    this.searchQuery = '';
    this.searchResults = [];
    this.router.navigate(['/' + result.category?.slug]);
  }
}