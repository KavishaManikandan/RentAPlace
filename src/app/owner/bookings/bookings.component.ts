import { Component, OnInit } from '@angular/core';
import { OwnerService } from 'src/app/core/owner.service';
import { ReservationService } from 'src/app/core/reservation.service';

@Component({
  selector: 'app-booking',
  templateUrl: './bookings.component.html'
})
export class BookingsComponent implements OnInit {
  bookings:any;
  ownerId!: number;

  constructor(private reservationService: ReservationService, private ownerService: OwnerService) {}

  ngOnInit(): void {
    this.ownerId = Number(localStorage.getItem('id'));
    this.loadBookings();
  }

  loadBookings() {
    this.ownerService.getOwnerBookings(this.ownerId).subscribe({
      next: (data) => (this.bookings = data),
      error: (err) => console.error(err)
    });
  }

  confirmBooking(id: number) {
    this.reservationService.updateStatus(id, 'Confirmed').subscribe({
      next: () => this.loadBookings(),
      error: (err) => console.error(err)
    });
  }

  deleteBooking(id: number) {
    if (confirm('Are you sure you want to delete this booking?')) {
      this.reservationService.deleteBooking(id).subscribe({
        next: () => this.loadBookings(),
        error: (err) => console.error(err)
      });
    }
  }
}
