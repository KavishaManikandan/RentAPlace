import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { PropertyListComponent } from './property-list.component';
import { PropertyService } from 'src/app/core/property.service';

describe('PropertyListComponent', () => {
  let component: PropertyListComponent;
  let fixture: ComponentFixture<PropertyListComponent>;
  let propertyServiceSpy: jasmine.SpyObj<PropertyService>;

  beforeEach(async () => {
    propertyServiceSpy = jasmine.createSpyObj('PropertyService', ['getAll']);

    await TestBed.configureTestingModule({
      declarations: [PropertyListComponent],
      providers: [{ provide: PropertyService, useValue: propertyServiceSpy }]
    }).compileComponents();

    fixture = TestBed.createComponent(PropertyListComponent);
    component = fixture.componentInstance;
  });

  it('should load properties on init', () => {
    const mockProperties = [
      { id: 1, title: 'Villa', location: 'Goa', propertyType: 'House', features: 'Pool' },
      { id: 2, title: 'Apartment', location: 'NYC', propertyType: 'Apartment', features: 'Gym' }
    ] as any;

    propertyServiceSpy.getAll.and.returnValue(of(mockProperties));

    component.ngOnInit();

    expect(propertyServiceSpy.getAll).toHaveBeenCalled();
    expect(component.properties.length).toBe(2);
    expect(component.allProperties).toEqual(mockProperties);
  });

  it('should filter properties based on location and type', () => {
    component.allProperties = [
      { id: 1, title: 'Villa', location: 'Goa', propertyType: 'House', features: 'Pool' },
      { id: 2, title: 'Apartment', location: 'NYC', propertyType: 'Apartment', features: 'Gym' }
    ] as any;

    component.filters.location = 'goa';
    component.filters.propertyType = 'house';

    component.onSearch();

    expect(component.properties.length).toBe(1);
    expect(component.properties[0].title).toBe('Villa');
  });
});
