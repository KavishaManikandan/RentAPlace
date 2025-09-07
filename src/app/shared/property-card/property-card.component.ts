import { Component, Input, OnInit } from '@angular/core';
import { Property } from '../../models/property.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-property-card',
  templateUrl: './property-card.component.html',
  styleUrls: ['./property-card.component.css']
})
export class PropertyCardComponent implements OnInit{
  @Input() property!: Property;
  images: string[] = [];

  constructor(private router:Router){}

  ngOnInit(): void {
    if (this.property?.imagePath) {
      this.images = this.property.imagePath.split(',');
    }
  }

   bookNow() {
    if (!!localStorage.getItem('token')) {
      this.router.navigate([`reservation/${this.property.propertyId}`]);
    } else {
      this.router.navigate(['/auth/login']);
    }
  }
}

