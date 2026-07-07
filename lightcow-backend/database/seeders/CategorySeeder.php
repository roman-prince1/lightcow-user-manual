<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Introduction', 'slug' => 'introduction', 'icon' => 'menu_book', 'order' => 1],
            ['name' => 'Getting Started', 'slug' => 'getting-started', 'icon' => 'rocket_launch', 'order' => 2],
            ['name' => 'Login', 'slug' => 'login', 'icon' => 'login', 'order' => 3],
            ['name' => 'Dashboard', 'slug' => 'dashboard', 'icon' => 'dashboard', 'order' => 4],
            ['name' => 'Live Tracking', 'slug' => 'live-tracking', 'icon' => 'location_on', 'order' => 5],
            ['name' => 'Trip History', 'slug' => 'trip-history', 'icon' => 'route', 'order' => 6],
            ['name' => 'Physiological Monitoring', 'slug' => 'physiological-monitoring', 'icon' => 'monitor_heart', 'order' => 7],
            ['name' => 'Alerts & Notifications', 'slug' => 'alerts', 'icon' => 'notifications', 'order' => 8],
            ['name' => 'Animal Management', 'slug' => 'animal-management', 'icon' => 'pets', 'order' => 9],
            ['name' => 'Tracker Management', 'slug' => 'tracker-management', 'icon' => 'cell_tower', 'order' => 10],
            ['name' => 'Site Management', 'slug' => 'site-management', 'icon' => 'map', 'order' => 11],
            ['name' => 'Herd Prophylaxis', 'slug' => 'herd-prophylaxis', 'icon' => 'vaccines', 'order' => 12],
            ['name' => 'Configuration', 'slug' => 'configuration', 'icon' => 'settings', 'order' => 13],
            ['name' => 'Glossary', 'slug' => 'glossary', 'icon' => 'library_books', 'order' => 14],
            ['name' => 'Support', 'slug' => 'support', 'icon' => 'help', 'order' => 15],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
}