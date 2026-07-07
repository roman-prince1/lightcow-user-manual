import { Component } from '@angular/core';

import { Hero } from '../hero/hero';
import { QuickAccess } from '../quick-access/quick-access';
import { PlatformOverview } from '../platform-overview/platform-overview';
import { LearningPath } from '../learning-path/learning-path';
import { NeedHelp } from '../need-help/need-help';

@Component({
  selector: 'app-home-content',
  standalone: true,
  imports: [
    Hero,
    QuickAccess,
    PlatformOverview,
    LearningPath,
    NeedHelp
  ],
  templateUrl: './home-content.html',
  styleUrl: './home-content.scss'
})
export class HomeContent {}