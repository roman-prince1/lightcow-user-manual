import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-physiological-monitoring',
  standalone: true,
  imports: [MatIconModule, RouterModule],
  templateUrl: './physiological-monitoring.html',
  styleUrl: './physiological-monitoring.scss',
})
export class PhysiologicalMonitoring {}