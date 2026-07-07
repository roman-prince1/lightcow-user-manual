import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [
    MatIconModule, 
    RouterModule
  ],
  templateUrl: './support.html',
  styleUrl: './support.scss',
})
export class Support {}