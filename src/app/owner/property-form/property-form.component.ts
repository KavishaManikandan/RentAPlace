import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/core/auth.service';
import { PropertyService } from 'src/app/core/property.service';

@Component({
  selector: 'app-property-form',
  templateUrl: './property-form.component.html'
})
export class PropertyFormComponent implements OnInit {
  propertyForm!: FormGroup;
  ownerId!: number;
  isEditMode = false;
  propertyId!: number;

  constructor(
    private fb: FormBuilder,
    private propertyService: PropertyService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const userid = Number(localStorage.getItem('id'));
    if (userid) {
      this.ownerId = userid;
    }

    // initialize form
    this.propertyForm = this.fb.group({
      title: ['', Validators.required],
      location: ['', Validators.required],
      propertyType: ['', Validators.required],
      features: [''],
      pricePerNight: [0, [Validators.required, Validators.min(1)]],
      rating: [0, [Validators.min(0), Validators.max(5)]],
      imagePath: ['', Validators.required]
    });

    // check route for edit mode
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.propertyId = +id;
        this.loadProperty(this.propertyId);
      }
    });
  }

  loadProperty(id: number) {
    this.propertyService.getById(id).subscribe({
      next: (property) => {
        this.propertyForm.patchValue(property);
      },
      error: (err) => {
        console.error('Failed to load property', err);
        alert('Error loading property details.');
      }
    });
  }

  onSubmit() {
    if (this.propertyForm.invalid) return;

    const payload = {
      id:this.propertyId,
      ownerId: this.ownerId,
      ...this.propertyForm.value
    };

    if (this.isEditMode) {
      this.propertyService.update(payload).subscribe({
        next: () => {
          alert('Property updated successfully!');
          this.router.navigate(['/owner/properties']);
        },
        error: (err) => {
          console.error(err);
          alert('Failed to update property.');
        }
      });
    } else {
      this.propertyService.addProperty(payload).subscribe({
        next: () => {
          alert('Property added successfully!');
          this.router.navigate(['/owner/properties']);
        },
        error: (err) => {
          console.error(err);
          alert('Failed to add property.');
        }
      });
    }
  }
}
