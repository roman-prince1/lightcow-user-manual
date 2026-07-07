<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\Category;
use Illuminate\Database\Seeder;

class ArticleSeeder extends Seeder
{
    public function run(): void
    {
        $articles = [
            [
                'slug' => 'introduction',
                'title' => 'Introduction to LightCow',
                'category_slug' => 'introduction',
                'content' => 'LightCow is a comprehensive livestock monitoring platform designed to help farmers, ranchers, and livestock managers track and monitor their animals in real time. Using GPS tracking technology and physiological sensors, LightCow provides valuable insights into animal health, location, and behavior. Key features include real-time tracking, health monitoring, alert system, and herd management.',
                'order' => 1
            ],
            [
                'slug' => 'getting-started',
                'title' => 'Getting Started with LightCow',
                'category_slug' => 'getting-started',
                'content' => 'This guide will walk you through the initial setup. Steps: Receive login credentials from your administrator. Access the platform URL. Login and change your password. Explore the dashboard. Configure your preferences including notifications, timezone, and display options.',
                'order' => 2
            ],
            [
                'slug' => 'login',
                'title' => 'Login to LightCow',
                'category_slug' => 'login',
                'content' => 'To access LightCow, navigate to your platform URL. Enter your username and password. Click Login. If you forgot your password, click Forgot Password and enter your registered email. Multi-Factor Authentication may be required. Troubleshooting: clear browser cache, verify Caps Lock is off, try a different browser.',
                'order' => 3
            ],
            [
                'slug' => 'dashboard',
                'title' => 'Dashboard Overview',
                'category_slug' => 'dashboard',
                'content' => 'The Dashboard provides a comprehensive overview of your livestock monitoring operations. It includes Summary Statistics showing total animals, active trackers, offline trackers, active alerts. Quick Actions for adding animals, assigning trackers, creating geofences. Live Map Preview and Recent Activity timeline. Statistics update every 30 seconds automatically.',
                'order' => 4
            ],
            [
                'slug' => 'live-tracking',
                'title' => 'Live Tracking',
                'category_slug' => 'live-tracking',
                'content' => 'Monitor real-time animal locations using GPS tracking technology. The map shows color-coded markers: Green healthy, Yellow attention needed, Red critical. Features include geofence boundaries, map controls, animal list panel. Click any animal marker to view details including coordinates, last update, GPS signal strength. Updates every 30 seconds.',
                'order' => 5
            ],
            [
                'slug' => 'trip-history',
                'title' => 'Trip History',
                'category_slug' => 'trip-history',
                'content' => 'Review historical movement patterns and analyze animal behavior. Select an animal, choose a date range, click Load History to display movement path on the map. Timeline Playback allows replaying movements with Play/Pause, Speed Control, and Timeline Scrubber. Movement Statistics include Total Distance, Average Speed, Time in Motion, Sites Visited. Data retained for 12 months.',
                'order' => 6
            ],
            [
                'slug' => 'physiological-monitoring',
                'title' => 'Physiological Monitoring',
                'category_slug' => 'physiological-monitoring',
                'content' => 'Monitor vital health indicators including heart rate, body temperature, activity level, and rumination. Navigate to Physiological Monitoring, select an animal, choose time range, view graphs and charts. Set alert thresholds for each metric. Define normal ranges, warning levels, and critical levels. Generate Individual Animal Reports and Herd Health Summary reports.',
                'order' => 7
            ],
            [
                'slug' => 'alerts',
                'title' => 'Alerts and Notifications',
                'category_slug' => 'alerts',
                'content' => 'Configure and manage alerts for geofence breaches, health anomalies, and tracker issues. Alert types: Critical for severe health issues and missing animals, Warning for metrics outside normal range and low battery, Informational for routine notifications. Manage alerts by viewing, acknowledging, resolving, adding notes, and filtering. Notification channels include Email, SMS, and In-App.',
                'order' => 8
            ],
            [
                'slug' => 'animal-management',
                'title' => 'Animal Management',
                'category_slug' => 'animal-management',
                'content' => 'Add, edit, and manage animal records. To add an animal: click Add Animal, enter ID name species breed, add optional details, assign to site, assign GPS tracker, upload photos, save. Animal profile includes Basic Information, Health Records, Tracking Assignment, and Genealogy. Bulk operations: import CSV, bulk edit, group assignment, export data.',
                'order' => 9
            ],
            [
                'slug' => 'tracker-management',
                'title' => 'Tracker Management',
                'category_slug' => 'tracker-management',
                'content' => 'Manage GPS tracking devices, monitor battery levels, assign trackers to animals. Tracker overview shows Online Status, Battery Level, Signal Strength, Assignment Status. To add tracker: click Add Tracker, enter device ID, select model, assign name, configure update frequency, register. New trackers take 5-10 minutes to appear online. Troubleshoot offline trackers by checking battery and cellular coverage.',
                'order' => 10
            ],
            [
                'slug' => 'site-management',
                'title' => 'Site Management',
                'category_slug' => 'site-management',
                'content' => 'Create and manage geofenced areas including pastures, facilities, and monitoring zones. To create geofence: navigate to Site Management, click Create Geofence, enter name and description, select shape Circle Rectangle or Polygon, draw boundary on map, configure alert settings, save. Geofence types: Pastures, Facilities, Restricted Areas, Water Sources. Configure Entry Alert, Exit Alert, Dwell Time Alert, Capacity Alert.',
                'order' => 11
            ],
            [
                'slug' => 'herd-prophylaxis',
                'title' => 'Herd Prophylaxis',
                'category_slug' => 'herd-prophylaxis',
                'content' => 'Manage vaccination schedules, treatment records, and prophylaxis programs. Record vaccinations by selecting animals, clicking Add Vaccination Record, choosing vaccine type, entering date and dosage, recording batch number, setting next due date. Treatment types: Vaccinations, Deworming, Antibiotics, Preventive Care. Track withdrawal periods and batch traceability for compliance.',
                'order' => 12
            ],
            [
                'slug' => 'configuration',
                'title' => 'Configuration',
                'category_slug' => 'configuration',
                'content' => 'Configure system settings including Time Zone, Language, Units of Measurement, Date Format. Notification Settings for Email SMS and In-App notifications. Display Settings for Map Style, Dashboard Layout, Data Refresh Rate, Theme. User Account Settings for updating profile, changing password, enabling MFA, managing sessions. Alert Threshold Configuration for Temperature, Heart Rate, Activity Level, Battery alerts.',
                'order' => 13
            ],
            [
                'slug' => 'glossary',
                'title' => 'Glossary',
                'category_slug' => 'glossary',
                'content' => 'Key terms: Alert - notification triggered by specific events. Animal Profile - complete record of individual animal. Dashboard - main overview page. Dwell Time - duration animal remains in geofenced area. Geofence - virtual boundary on map. GPS Tracker - device using satellites to track location. Herd - group of livestock. Live Tracking - real-time monitoring. MFA - Multi-Factor Authentication. Physiological Monitoring - tracking vital health indicators. Prophylaxis - preventive medical treatments. Rumination - chewing cud in ruminant animals.',
                'order' => 14
            ],
            [
                'slug' => 'support',
                'title' => 'Support and Help',
                'category_slug' => 'support',
                'content' => 'Contact support via Email at system.support@lightgroup.co.com, Phone at +237 683174716 Mon-Fri 8AM-6PM, or Live Chat on the platform. FAQ: GPS updates every 30 seconds, tracker offline check battery and coverage, GPS accuracy 5-10 meters, export data in CSV Excel PDF, trip history stored 12 months. Troubleshoot login issues by clearing cache and verifying credentials.',
                'order' => 15
            ],
        ];

        foreach ($articles as $articleData) {
            $category = Category::where('slug', $articleData['category_slug'])->first();

            if ($category) {
                Article::create([
                    'category_id' => $category->id,
                    'title'       => $articleData['title'],
                    'slug'        => $articleData['slug'],
                    'content'     => $articleData['content'],
                    'order'       => $articleData['order'],
                ]);
            }
        }
    }
}