import { Component, OnInit } from '@angular/core';
import { OwnerService } from 'src/app/core/owner.service';

@Component({
  selector: 'app-messages',
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.css']
})
export class MessagesComponent implements OnInit {
conversations: any;
  selectedUserId!: number;
  selectedPropertyId!: number;

  constructor(private ownerService: OwnerService) {}

  ngOnInit(): void {
    this.loadConversations();
  }

  loadConversations() {
    const id=Number(localStorage.getItem('id'))
    this.ownerService.getOwnerConversations(id).subscribe({
      next: (data) => (this.conversations = data),
      error: (err) => console.error(err)
    });
  }

  selectConversation(convo: any) {
    this.selectedUserId = convo.senderId;
    this.selectedPropertyId = convo.propertyId;
    console.log('inside',this.selectedUserId)
  }
}
