<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ChatMessage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ChatController extends Controller
{
    // Auto-reply keywords and responses
    private array $autoReplies = [
        'login'      => 'To login to LightCow, navigate to your platform URL and enter your username and password. If you forgot your password, click "Forgot Password?" on the login page.',
        'password'   => 'To reset your password, click "Forgot Password?" on the login page and enter your registered email. You will receive a reset link within a few minutes.',
        'tracker'    => 'GPS trackers update every 30 seconds when animals are moving. If a tracker goes offline, check the battery level and cellular coverage in the area.',
        'gps'        => 'GPS accuracy is typically 5-10 meters under good conditions. Dense tree cover or buildings may reduce accuracy.',
        'alert'      => 'You can configure alerts in Configuration → Alert Settings. Choose alert types, thresholds, and notification channels (email, SMS, in-app).',
        'dashboard'  => 'The Dashboard shows a summary of your herd including total animals, active trackers, active alerts, and a live map view.',
        'map'        => 'The live map shows real-time animal locations with color-coded markers. Green = healthy, Yellow = attention needed, Red = critical.',
        'export'     => 'You can export data in CSV, Excel, or PDF formats. Navigate to the relevant section and click the Export button.',
        'contact'    => 'You can reach us at system.support@lightgroup.co.com or call +237 683174716. We are available Mon-Fri, 8AM-6PM.',
        'hello'      => 'Hello! Welcome to LightCow Support. How can I help you today? Feel free to ask any question about the platform.',
        'hi'         => 'Hi there! Welcome to LightCow Support. How can I help you today?',
        'bonjour'    => 'Bonjour! Bienvenue sur le support LightCow. Comment puis-je vous aider aujourd\'hui?',
        'help'       => 'I am here to help! You can ask me about: Login, GPS Tracking, Alerts, Dashboard, Animal Management, Tracker setup, or any other LightCow feature.',
        'animal'     => 'To add a new animal, go to Animal Management and click "Add Animal". Fill in the required information including ID, name, species, and breed.',
        'geofence'   => 'Geofences are virtual boundaries on the map. Go to Site Management to create geofences for your pastures and facilities.',
        'battery'    => 'If a tracker battery is low, you will receive an alert. Recharge the device and verify it reconnects within 30 minutes.',
        'offline'    => 'If a tracker is offline, check: 1) Battery level, 2) Cellular coverage in the area, 3) Physical condition of device. Contact support if offline for more than 24 hours.',
        'thank'      => 'You are welcome! Is there anything else I can help you with?',
        'merci'      => 'De rien! Y a-t-il autre chose que je peux faire pour vous?',
        'animal'     => 'To add a new animal, go to Animal Management and click "Add Animal". Enter ID, name, species, and breed. You can also assign a GPS tracker and upload photos.',
        'herd'       => 'Manage your entire herd in the Animal Management section. You can add, edit, filter, and export animal records.',
        'breed'      => 'You can record animal breed information in the Animal Profile under Basic Information. This includes species, breed, sex, date of birth, and weight.',
        'health'     => 'Monitor animal health in the Physiological Monitoring section. Track heart rate, body temperature, activity level, and rumination patterns.',
        'vaccination'=> 'Record vaccinations in Herd Prophylaxis. Click "Add Vaccination Record", choose vaccine type, enter date and dosage, and set next due date for boosters.',
        'import'     => 'To import multiple animals at once, go to Animal Management and use the Import Animals feature. Download the CSV template first to ensure correct formatting.',
        'heart'      => 'Monitor Heart Rate in Physiological Monitoring. Set normal ranges and critical levels in Alert Threshold Configuration.',
        'temperature'=> 'Monitor body temperature in Physiological Monitoring. Define high/low temperature thresholds by animal type in Configuration.',
        'activity'   => 'Monitor Activity Level in Physiological Monitoring. Configure alerts for abnormal activity patterns that may indicate health issues.',
        'rumination' => 'Monitor Rumination in Physiological Monitoring. Rumination is a digestive health indicator for cattle. Low rumination may indicate illness.',
        'physiological'  => 'Physiological Monitoring tracks vital health indicators including heart rate, body temperature, activity level, and rumination. Requires compatible sensors.',
    ];


    // GET /api/chat/{sessionId}
    public function getMessages($sessionId)
    {
        return ChatMessage::where('session_id', $sessionId)
            ->orderBy('created_at')
            ->get();
    }

    // POST /api/chat
    public function sendMessage(Request $request)
    {
        $validated = $request->validate([
            'session_id' => 'required|string',
            'sender'     => 'required|in:visitor,staff',
            'message'    => 'required|string',
        ]);

        // Save visitor message
        $chatMessage = ChatMessage::create($validated);

        if ($validated['sender'] === 'visitor') {
            $autoReply = $this->getAutoReply($validated['message']);

            if ($autoReply) {
                // Simple question — auto reply instantly, no email
                ChatMessage::create([
                    'session_id' => $validated['session_id'],
                    'sender'     => 'staff',
                    'message'    => $autoReply,
                ]);
            } else {
                // Complex question — notify staff by email
                Mail::raw(
                    "New chat message requiring staff attention:\n\nSession: {$validated['session_id']}\nMessage: {$validated['message']}\n\nReply at: http://127.0.0.1:8000/admin/chat/{$validated['session_id']}",
                    function ($mail) {
                        $mail->to('system.support@lightgroup.co.com')
                             ->subject('🔔 LightCow Live Chat - Staff Reply Needed');
                    }
                );

                // Let visitor know staff was notified
                ChatMessage::create([
                    'session_id' => $validated['session_id'],
                    'sender'     => 'staff',
                    'message'    => 'Thank you for your message! Our support team has been notified and will reply shortly. Expected response time: within 2 hours during business hours (Mon-Fri, 8AM-6PM).',
                ]);
            }
        }

        return response()->json($chatMessage, 201);
    }

    // Match message against known keywords
    private function getAutoReply(string $message): ?string
    {
        $message = strtolower(trim($message));

        foreach ($this->autoReplies as $keyword => $reply) {
            if (str_contains($message, $keyword)) {
                return $reply;
            }
        }

        return null;
    }
}