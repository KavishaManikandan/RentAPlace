import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RenterRoutingModule } from './renter-routing.module';
import { PropertyListComponent } from './property-list/property-list.component';
import { PropertyDetailComponent } from './property-detail/property-detail.component';
import { ReservationsComponent } from './reservations/reservations.component';
import { SharedModule } from '../shared/shared.module';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    PropertyListComponent,
    PropertyDetailComponent,
    ReservationsComponent,
  ],
  imports: [
    CommonModule,
    RenterRoutingModule,
    SharedModule,
    FormsModule
  ]
})
export class RenterModule { }
