import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-chat-widget',
  templateUrl: './chat-widget.component.html',
  styleUrls: ['./chat-widget.component.css']
})
export class ChatWidgetComponent {
  @Input() propertyId!: number;
  @Input() otherUserId!: number;

  isOpen = false;

  toggleChat() {
    this.isOpen = !this.isOpen;
  }
}
