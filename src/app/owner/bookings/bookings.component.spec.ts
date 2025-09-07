import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { BookingsComponent } from './bookings.component';
import { OwnerService } from 'src/app/core/owner.service';
import { ReservationService } from 'src/app/core/reservation.service';

describe('BookingsComponent', () => {
  let component: BookingsComponent;
  let fixture: ComponentFixture<BookingsComponent>;
  let ownerServiceSpy: jasmine.SpyObj<OwnerService>;
  let reservationServiceSpy: jasmine.SpyObj<ReservationService>;

  beforeEach(async () => {
    ownerServiceSpy = jasmine.createSpyObj('OwnerService', ['getOwnerBookings']);
    reservationServiceSpy = jasmine.createSpyObj('ReservationService', ['updateStatus', 'deleteBooking']);

    await TestBed.configureTestingModule({
      declarations: [BookingsComponent],
      providers: [
        { provide: OwnerService, useValue: ownerServiceSpy },
        { provide: ReservationService, useValue: reservationServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(BookingsComponent);
    component = fixture.componentInstance;
    spyOn(localStorage, 'getItem').and.returnValue('1'); // mock ownerId
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should load bookings on init', () => {
    const mockData = [{ id: 1, status: 'Pending' }];
    ownerServiceSpy.getOwnerBookings.and.returnValue(of(mockData));

    component.ngOnInit();

    expect(ownerServiceSpy.getOwnerBookings).toHaveBeenCalledWith(1);
    expect(component.bookings).toEqual(mockData);
  });

  it('should confirm a booking', () => {
    reservationServiceSpy.updateStatus.and.returnValue(of({}));
    ownerServiceSpy.getOwnerBookings.and.returnValue(of([]));

    component.confirmBooking(1);

    expect(reservationServiceSpy.updateStatus).toHaveBeenCalledWith(1, 'Confirmed');
    expect(ownerServiceSpy.getOwnerBookings).toHaveBeenCalled();
  });

  it('should delete a booking when confirmed', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    reservationServiceSpy.deleteBooking.and.returnValue(of());
    ownerServiceSpy.getOwnerBookings.and.returnValue(of([]));

    component.deleteBooking(1);

    expect(reservationServiceSpy.deleteBooking).toHaveBeenCalledWith(1);
  });
});
