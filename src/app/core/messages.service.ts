import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MessageDto {
  messageId: number;
  propertyId: number;
  senderId: number;
  recipientId: number;
  content: string;
  createdAt: string;
  isRead: boolean;
}

@Injectable({ providedIn: 'root' })
export class MessageService {
  private api = 'http://localhost:5258/api/messages';

  constructor(private http: HttpClient) {}

 getThread(propertyId: number, otherUserId: number): Observable<MessageDto[]> {
  return this.http.get<MessageDto[]>(`${this.api}/thread`, {
    params: { propertyId: propertyId.toString(), otherUserId: otherUserId.toString() }
  });
}

  send(propertyId: number, recipientId: number, content: string): Observable<MessageDto> {
    return this.http.post<MessageDto>(this.api, { propertyId, recipientId, content });
  }
}
