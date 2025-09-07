import { Component, OnInit } from '@angular/core';
import { PropertyService } from '../../core/property.service';
import { Property } from '../../models/property.model';
import { ReservationService } from 'src/app/core/reservation.service';

@Component({
  selector: 'app-my-properties',
  templateUrl: './my-properties.component.html',
  styleUrls: ['./my-properties.component.css']
})
export class MyPropertiesComponent implements OnInit {
  myProperties: Property[] = [];

  constructor(private propertyService: PropertyService, private reservationService: ReservationService) { }

  ngOnInit(): void {
    this.loadProperties();
  }

  loadProperties() {
    this.propertyService.getAll().subscribe({
      next: (res) => (this.myProperties = res.filter(p => p.ownerId === this.getOwnerId())),
      error: (err) => console.error(err)
    });
  }

  private getOwnerId(): number {
    return Number(localStorage.getItem('id'));
  }

  deleteProperty(id: number): void {
    if (confirm('Are you sure you want to delete this property?')) {
      this.propertyService.delete(id).subscribe({
        next: () => this.loadProperties(),
        error: (err) => {
          if (err.error === 'Cannot delete property with existing reservations.') {
            alert('Cannot delete property with existing reservations.')
          }
          console.error('Delete failed', err)
        }


      });
    }
  }

}

