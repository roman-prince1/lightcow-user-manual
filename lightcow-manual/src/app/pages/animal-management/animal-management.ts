import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-animal-management',
  standalone: true,
  imports: [MatIconModule, RouterModule],
  templateUrl: './animal-management.html',
  styleUrl: './animal-management.scss',
})
export class AnimalManagement {}