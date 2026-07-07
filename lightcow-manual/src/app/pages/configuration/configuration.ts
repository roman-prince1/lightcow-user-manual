import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-configuration',
  standalone: true,
  imports: [MatIconModule, RouterModule],
  templateUrl: './configuration.html',
  styleUrl: './configuration.scss',
})
export class Configuration {}