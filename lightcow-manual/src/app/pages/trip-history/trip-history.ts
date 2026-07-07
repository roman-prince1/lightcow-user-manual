import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-trip-history',
  standalone: true,
  imports: [MatIconModule, RouterModule],
  templateUrl: './trip-history.html',
  styleUrl: './trip-history.scss',
})
export class TripHistory {}