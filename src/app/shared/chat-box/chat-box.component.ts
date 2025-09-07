import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { interval, Subscription } from 'rxjs';
import { AuthService } from 'src/app/core/auth.service';
import { MessageDto, MessageService } from 'src/app/core/messages.service';

@Component({
  selector: 'app-chat-box',
  templateUrl: './chat-box.component.html',
  styleUrls: ['./chat-box.component.css']
})
export class ChatBoxComponent implements OnInit, OnDestroy, OnChanges {
  @Input() propertyId!: number;
  @Input() otherUserId!: number; // the "other" person (owner if renter, renter if owner)

  messages: MessageDto[] = [];
  newMessage = '';
  me!: string | null;
  pollingSub?: Subscription;

  constructor(private msgSvc: MessageService, private auth: AuthService) {}
  ngOnChanges(changes: SimpleChanges): void {
     this.me = localStorage.getItem('id') 
     console.log('inside onchanges')
    this.load();
  }

  ngOnInit(): void {
    this.me = localStorage.getItem('id') // implement in AuthService (decode JWT)
    this.load();
    console.log('inside onint')
    // simple polling every 5s (you can switch to SignalR later)
    // this.pollingSub = interval(5000).subscribe(() => this.load());
  }

  ngOnDestroy(): void {
    this.pollingSub?.unsubscribe();
  }

  load() {
    this.msgSvc.getThread(this.propertyId, this.otherUserId).subscribe({
      next: res => this.messages = res,
      error: () => {}
    });
  }

  send() {
    const content = this.newMessage.trim();
    if (!content) return;

    this.msgSvc.send(this.propertyId, this.otherUserId, content).subscribe({
      next: sent => {
        this.messages = [...this.messages, sent];
        this.newMessage = '';
      },
      error: () => {}
    });
  }

  isMine(m: MessageDto) {
    return this.me != null && m.senderId === Number(this.me);
  }
}
