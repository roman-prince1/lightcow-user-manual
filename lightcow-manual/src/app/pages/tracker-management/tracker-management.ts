import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-tracker-management',
  standalone: true,
  imports: [MatIconModule, RouterModule],
  templateUrl: './tracker-management.html',
  styleUrl: './tracker-management.scss',
})
export class TrackerManagement {}