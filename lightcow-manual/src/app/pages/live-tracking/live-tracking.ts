import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-live-tracking',
  standalone: true,
  imports: [MatIconModule, RouterModule],
  templateUrl: './live-tracking.html',
  styleUrl: './live-tracking.scss',
})
export class LiveTracking {}