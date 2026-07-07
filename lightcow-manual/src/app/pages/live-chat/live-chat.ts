import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-live-chat',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule],
  templateUrl: './live-chat.html',
  styleUrl: './live-chat.scss'
})
export class LiveChat implements OnInit, OnDestroy {
  @ViewChild('messageContainer') messageContainer!: ElementRef;

  messages: any[] = [];
  newMessage = '';
  sessionId = '';
  isSending = false;
  private pollInterval: any;

  constructor(private chatService: ChatService) {}

  ngOnInit() {
    this.sessionId = 'session_' + Math.random().toString(36).substr(2, 9);
    this.loadMessages();

    // Poll every 1 second for staff/auto replies
    this.pollInterval = setInterval(() => {
      this.loadMessages();
    }, 1000);
  }

  ngOnDestroy() {
    clearInterval(this.pollInterval);
  }

  loadMessages() {
    this.chatService.getMessages(this.sessionId).subscribe({
      next: (data) => {
        if (JSON.stringify(data) !== JSON.stringify(this.messages)) {
          this.messages = data;
          setTimeout(() => this.scrollToBottom(), 50);
        }
      },
      error: (err) => console.error('Error:', err)
    });
  }

  sendMessage() {
    if (!this.newMessage.trim() || this.isSending) return;

    const message = this.newMessage.trim();
    this.newMessage = '';
    this.isSending = true;

    // Show message instantly in UI before server responds
    const tempMessage = {
      id: 'temp_' + Date.now(),
      session_id: this.sessionId,
      sender: 'visitor',
      message: message,
      created_at: new Date().toISOString()
    };
    this.messages = [...this.messages, tempMessage];
    setTimeout(() => this.scrollToBottom(), 50);

    // Send to server in background
    this.chatService.sendMessage(this.sessionId, message, 'visitor').subscribe({
      next: () => {
        this.isSending = false;
        // Load real messages from server (replaces temp message)
        this.loadMessages();
        // Load again after 800ms to catch auto-reply
        setTimeout(() => this.loadMessages(), 800);
      },
      error: (err) => {
        console.error('Error sending:', err);
        this.isSending = false;
        // Remove temp message if send failed
        this.messages = this.messages.filter(m => m.id !== tempMessage.id);
      }
    });
  }

  onKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  scrollToBottom() {
    if (this.messageContainer) {
      this.messageContainer.nativeElement.scrollTop =
        this.messageContainer.nativeElement.scrollHeight;
    }
  }

  formatTime(timestamp: string): string {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}