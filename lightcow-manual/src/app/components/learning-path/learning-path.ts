import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-learning-path',
  standalone: true,
  imports: [MatIconModule, RouterModule],
  templateUrl: './learning-path.html',
  styleUrl: './learning-path.scss',
})
export class LearningPath {}