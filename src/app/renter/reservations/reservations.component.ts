import { Component, OnInit } from '@angular/core';
import { PropertyService } from '../../core/property.service';
import { Reservation } from '../../models/reservation.model';
import { ActivatedRoute, Router } from '@angular/router';
import { ReservationService } from 'src/app/core/reservation.service';

@Component({
  selector: 'app-reservations',
  templateUrl: './reservations.component.html',
  styleUrls: ['./reservations.component.css']
})
export class ReservationsComponent implements OnInit {
  reservations: Reservation[] = [];
  propertyId!: number;
  property: any;
  reservation: any = {
    checkIn: '',
    checkOut: '',
    guests: 1
  };
  images:any;
  propertyReserved=false;

  constructor(private route: ActivatedRoute,
    private propertyService: PropertyService,
    private reservationService: ReservationService,
    private router: Router) { }

    ngOnInit(): void {
    this.propertyId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadProperty();
  }


  loadProperty() {
    this.propertyService.getById(this.propertyId).subscribe({
      next: res => (this.property = res,  this.images = this.property.imagePath.split(',')),
      error: err => console.error('Error loading property', err)
    });
  }

  onBook() {
    this.propertyReserved=false;
    const id = localStorage.getItem('id');
    const booking = {
      propertyId: this.propertyId,
      userId: id,
      ...this.reservation
    };

    this.reservationService.createReservation(booking).subscribe({
      next: res => {
        alert('Reservation successful!');
        this.router.navigate(['/']); // redirect to homepage
      },
      error: err => {
        if(err.message="Property is already booked for these dates."){
          this.propertyReserved=true;
        }
        console.error('Error creating reservation', err)}
    });
  }
}
