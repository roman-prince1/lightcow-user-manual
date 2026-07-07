import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-platform-overview',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './platform-overview.html',
  styleUrl: './platform-overview.scss',
})
export class PlatformOverview {}