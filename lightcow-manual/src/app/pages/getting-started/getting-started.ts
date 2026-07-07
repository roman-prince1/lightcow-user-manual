import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-getting-started',
  standalone: true,
  imports: [MatIconModule, RouterModule],
  templateUrl: './getting-started.html',
  styleUrl: './getting-started.scss',
})
export class GettingStarted {}