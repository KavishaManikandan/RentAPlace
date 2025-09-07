import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PropertyCardComponent } from './property-card/property-card.component';
import { ChatBoxComponent } from './chat-box/chat-box.component';
import { FormsModule } from '@angular/forms';
import { ChatWidgetComponent } from './chat-widget/chat-widget.component';



@NgModule({
  declarations: [PropertyCardComponent, ChatBoxComponent, ChatWidgetComponent],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports:[PropertyCardComponent,ChatBoxComponent,ChatWidgetComponent]
})
export class SharedModule { }
