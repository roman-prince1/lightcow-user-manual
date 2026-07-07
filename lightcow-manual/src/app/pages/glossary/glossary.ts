import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-glossary',
  standalone: true,
  imports: [MatIconModule, RouterModule],
  templateUrl: './glossary.html',
  styleUrl: './glossary.scss',
})
export class Glossary {}