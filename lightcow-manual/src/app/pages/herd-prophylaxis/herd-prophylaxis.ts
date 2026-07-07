import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-herd-prophylaxis',
  standalone: true,
  imports: [MatIconModule, RouterModule],
  templateUrl: './herd-prophylaxis.html',
  styleUrl: './herd-prophylaxis.scss',
})
export class HerdProphylaxis {}