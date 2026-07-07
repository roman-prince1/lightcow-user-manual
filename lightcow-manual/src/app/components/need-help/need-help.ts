import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-need-help',
  imports: [
    MatIconModule,
    RouterLink
  ],
  templateUrl: './need-help.html',
  styleUrl: './need-help.scss',
})
export class NeedHelp {}
