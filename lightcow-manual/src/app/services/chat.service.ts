import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ChatService {
  private baseUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  getMessages(sessionId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/chat/${sessionId}`);
  }

  sendMessage(sessionId: string, message: string, sender: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/chat`, {
      session_id: sessionId,
      message: message,
      sender: sender
    });
  }
}