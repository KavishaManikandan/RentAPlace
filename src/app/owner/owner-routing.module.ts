import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MyPropertiesComponent } from './my-properties/my-properties.component';
import { PropertyFormComponent } from './property-form/property-form.component';
import { MessagesComponent } from './messages/messages.component';
import { BookingsComponent } from './bookings/bookings.component';

const routes: Routes = [
  {path:'properties',component:MyPropertiesComponent},
  { path: 'properties/new', component: PropertyFormComponent },
   { path: 'properties/edit/:id', component: PropertyFormComponent },
  { path: 'bookings', component: BookingsComponent },
  { path: 'messages', component: MessagesComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OwnerRoutingModule { }
