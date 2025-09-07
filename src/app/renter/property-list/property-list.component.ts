import { Component, OnInit } from '@angular/core';
import { PropertyService } from '../../core/property.service';
import { Property } from '../../models/property.model';

@Component({
  selector: 'app-property-list',
  templateUrl: './property-list.component.html',
  styleUrls: ['./property-list.component.css']
})
export class PropertyListComponent implements OnInit {
  properties: Property[] = [];
  allProperties: any;
  filters: any = {
    location: '',
    propertyType: '',
    features: '',
    checkIn: '',
    checkOut: ''
  };

  constructor(private propertyService: PropertyService) { }

  ngOnInit(): void {
    this.propertyService.getAll().subscribe({
      next: (res) => (this.properties = res, this.allProperties = res),
      error: (err) => console.error(err)
    });
  }

  onSearch(): void {
    this.properties = this.allProperties.filter((p:any) => {
      return (
        (!this.filters.location || p.location.toLowerCase().includes(this.filters.location.toLowerCase())) &&
        (!this.filters.propertyType || p.propertyType.toLowerCase() === this.filters.propertyType.toLowerCase()) &&
        (!this.filters.features || p.features.toLowerCase().includes(this.filters.features.toLowerCase()))
      );
    });
  }
}

