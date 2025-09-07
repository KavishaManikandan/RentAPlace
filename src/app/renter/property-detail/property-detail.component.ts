import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PropertyService } from '../../core/property.service';
import { Property } from '../../models/property.model';

@Component({
  selector: 'app-property-detail',
  templateUrl: './property-detail.component.html',
  styleUrls: ['./property-detail.component.css']
})
export class PropertyDetailComponent implements OnInit {
  property!: Property;

  constructor(private route: ActivatedRoute, private propertyService: PropertyService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.propertyService.getById(id).subscribe({
      next: (res) => (this.property = res),
      error: (err) => console.error(err)
    });
  }
  reserveProperty() {
  const reservation = {
    id: 0,
    propertyId: this.property.id,
    userId: Number(localStorage.getItem('userId')),
    checkIn: new Date(),   // you can take this from form input
    checkOut: new Date(),
    status:'Pending'
  };

  this.propertyService.reserve(reservation).subscribe({
    next: () => alert('Reservation request sent!'),
    error: (err) => console.error(err)
  });
}

}
