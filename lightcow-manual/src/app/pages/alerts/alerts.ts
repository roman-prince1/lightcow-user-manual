import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-alerts',
  standalone: true,
  imports: [
    MatIconModule,
    RouterModule
  ],
  templateUrl: './alerts.html',
  styleUrl: './alerts.scss',
})
export class Alerts {}