import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Introduction } from './pages/introduction/introduction';
import { GettingStarted } from './pages/getting-started/getting-started';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { LiveTracking } from './pages/live-tracking/live-tracking';
import { TripHistory } from './pages/trip-history/trip-history';
import { PhysiologicalMonitoring } from './pages/physiological-monitoring/physiological-monitoring';
import { Alerts } from './pages/alerts/alerts';
import { AnimalManagement } from './pages/animal-management/animal-management';
import { TrackerManagement } from './pages/tracker-management/tracker-management';
import { SiteManagement } from './pages/site-management/site-management';
import { HerdProphylaxis } from './pages/herd-prophylaxis/herd-prophylaxis';
import { Configuration } from './pages/configuration/configuration';
import { Glossary } from './pages/glossary/glossary';
import { Support } from './pages/support/support';
import { LiveChat } from './pages/live-chat/live-chat';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'introduction',
    component: Introduction
  },
  {
    path: 'getting-started',
    component: GettingStarted
  },
  { 
    path: 'login', 
    component: Login 
  },
  {
    path: 'dashboard',
    component: Dashboard
  },
  {
    path: 'live-tracking',
    component: LiveTracking
  },
  {
    path: 'trip-history',
    component:TripHistory
  },
  { 
    path: 'physiological-monitoring',
    component: PhysiologicalMonitoring
  },
  { path: 'alerts',
    component: Alerts 
  },
  {
   path: 'animal-management',
   component: AnimalManagement
  },
  {
    path: 'tracker-management',
    component: TrackerManagement
 },
 { 
   path: 'site-management', 
   component: SiteManagement 
 },
  {
     path: 'herd-prophylaxis', 
     component: HerdProphylaxis 
  },
  { 
    path: 'configuration', 
    component: Configuration 
  },
  { 
    path: 'glossary', 
    component: Glossary 
  },
  { 
    path: 'support', 
    component: Support 
  },
  { 
    path: 'live-chat', 
    component: LiveChat
  }
]