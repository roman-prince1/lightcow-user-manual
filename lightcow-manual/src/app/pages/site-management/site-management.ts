import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-site-management',
  standalone: true,
  imports: [MatIconModule, RouterModule],
  templateUrl: './site-management.html',
  styleUrl: './site-management.scss',
})
export class SiteManagement {}