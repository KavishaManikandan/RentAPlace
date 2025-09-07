import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PropertyListComponent } from './property-list/property-list.component';
import { PropertyDetailComponent } from './property-detail/property-detail.component';
import { ReservationsComponent } from './reservations/reservations.component';

const routes: Routes = [
  {path:'',component:PropertyListComponent},
  {path:'property-detail',component:PropertyDetailComponent},
  {path:'reservation/:id',component:ReservationsComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RenterRoutingModule { }
