import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OwnerRoutingModule } from './owner-routing.module';
import { PropertyFormComponent } from './property-form/property-form.component';
import { MyPropertiesComponent } from './my-properties/my-properties.component';
import { SharedModule } from '../shared/shared.module';
import { BookingsComponent } from './bookings/bookings.component';
import { MessagesComponent } from './messages/messages.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    PropertyFormComponent,
    MyPropertiesComponent,
    BookingsComponent,
    MessagesComponent,
  ],
  imports: [
    CommonModule,
    OwnerRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class OwnerModule { }
