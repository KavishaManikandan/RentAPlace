import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { MyPropertiesComponent } from './my-properties.component';
import { PropertyService } from 'src/app/core/property.service';
import { ReservationService } from 'src/app/core/reservation.service';

describe('MyPropertiesComponent', () => {
  let component: MyPropertiesComponent;
  let fixture: ComponentFixture<MyPropertiesComponent>;
  let propertyServiceSpy: jasmine.SpyObj<PropertyService>;

  beforeEach(async () => {
    propertyServiceSpy = jasmine.createSpyObj('PropertyService', ['getAll', 'delete']);

    await TestBed.configureTestingModule({
      declarations: [MyPropertiesComponent],
      providers: [
        { provide: PropertyService, useValue: propertyServiceSpy },
        { provide: ReservationService, useValue: {} } // not used directly here
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MyPropertiesComponent);
    component = fixture.componentInstance;

    spyOn(localStorage, 'getItem').and.returnValue('1'); // mock logged-in ownerId
  });

  it('should load properties only for the logged-in owner', () => {
    const mockProperties = [
      { id: 1, ownerId: 1, title: 'My House' },
      { id: 2, ownerId: 2, title: 'Other House' }
    ] as any;

    propertyServiceSpy.getAll.and.returnValue(of(mockProperties));

    component.loadProperties();

    expect(propertyServiceSpy.getAll).toHaveBeenCalled();
    expect(component.myProperties.length).toBe(1);
    expect(component.myProperties[0].title).toBe('My House');
  });

  it('should delete a property and reload properties when confirmed', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    propertyServiceSpy.delete.and.returnValue(of(void 0));
    propertyServiceSpy.getAll.and.returnValue(of([]));

    component.deleteProperty(1);

    expect(propertyServiceSpy.delete).toHaveBeenCalledWith(1);
    expect(propertyServiceSpy.getAll).toHaveBeenCalled();
  });
});
