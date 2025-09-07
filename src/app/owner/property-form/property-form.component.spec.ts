import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { PropertyFormComponent } from './property-form.component';
import { PropertyService } from 'src/app/core/property.service';
import { AuthService } from 'src/app/core/auth.service';

describe('PropertyFormComponent', () => {
  let component: PropertyFormComponent;
  let fixture: ComponentFixture<PropertyFormComponent>;
  let propertyServiceSpy: jasmine.SpyObj<PropertyService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    propertyServiceSpy = jasmine.createSpyObj('PropertyService', ['getById', 'addProperty', 'update']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [PropertyFormComponent],
      providers: [
        { provide: PropertyService, useValue: propertyServiceSpy },
        { provide: AuthService, useValue: {} },
        { provide: Router, useValue: routerSpy },
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(new Map()) } // no id → add mode
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PropertyFormComponent);
    component = fixture.componentInstance;
    spyOn(localStorage, 'getItem').and.returnValue('1'); // mock ownerId
    fixture.detectChanges();
  });

  it('should load property in edit mode and patch form', () => {
    const property = { id: 10, title: 'Test House', location: 'NYC', propertyType: 'Apartment', pricePerNight: 100, rating: 4, imagePath: 'img.jpg', features: [''], ownerId: 1, description:'',type:'',propertyId:1,price:23 };
    
    // simulate edit mode
    (TestBed.inject(ActivatedRoute) as any).paramMap = of(new Map([['id', '10']]));
    propertyServiceSpy.getById.and.returnValue(of(property));

    component.ngOnInit();

    expect(propertyServiceSpy.getById).toHaveBeenCalledWith(10);
    expect(component.propertyForm.value.title).toBe('Test House');
  });

  it('should submit a new property in add mode', () => {
    component.isEditMode = false;
    component.propertyForm.setValue({
      title: 'Villa',
      location: 'Goa',
      propertyType: 'House',
      features: '',
      pricePerNight: 200,
      rating: 5,
      imagePath: 'villa.jpg'
    });

    propertyServiceSpy.addProperty.and.returnValue(of({ title: 'Villa',
      location: 'Goa',
      propertyType: 'House',
      features: [''],
      pricePerNight: 200,
      rating: 5,
      imagePath: 'villa.jpg',description:'',type:'',propertyId:1,price:23,id:1,ownerId:1}));

    component.onSubmit();

    expect(propertyServiceSpy.addProperty).toHaveBeenCalled();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/owner/properties']);
  });
});
