import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-introduction',
  standalone: true,
  imports: [MatIconModule, RouterModule],
  templateUrl: './introduction.html',
  styleUrl: './introduction.scss',
})
export class Introduction {}