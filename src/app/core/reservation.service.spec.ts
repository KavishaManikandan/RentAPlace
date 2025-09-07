import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ReservationService } from './reservation.service';
import { Reservation } from '../models/reservation.model';

describe('ReservationService', () => {
  let service: ReservationService;
  let httpMock: HttpTestingController;
  const apiUrl = 'http://localhost:5258/api/reservations';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ReservationService]
    });

    service = TestBed.inject(ReservationService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // check no outstanding requests
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch user reservations', () => {
    const mockReservations: Reservation[] = [
      { id: 1, propertyId: 10, userId: 5, status: 'Confirmed' } as Reservation
    ];

    service.getUserReservations(5).subscribe((res) => {
      expect(res).toEqual(mockReservations);
    });

    const req = httpMock.expectOne(`${apiUrl}/user/5`);
    expect(req.request.method).toBe('GET');
    req.flush(mockReservations);
  });

  it('should fetch owner reservations', () => {
    const mockReservations: Reservation[] = [
      { id: 2, propertyId: 11, userId: 7,  status: 'Pending' } as Reservation
    ];

    service.getOwnerReservations(99).subscribe((res) => {
      expect(res).toEqual(mockReservations);
    });

    const req = httpMock.expectOne(`${apiUrl}/owner/99`);
    expect(req.request.method).toBe('GET');
    req.flush(mockReservations);
  });

  it('should confirm a reservation', () => {
    const updated: Reservation = { id: 1, propertyId: 10, userId: 5, status: 'Confirmed' } as Reservation;

    service.confirmReservation(1).subscribe((res) => {
      expect(res).toEqual(updated);
    });

    const req = httpMock.expectOne(`${apiUrl}/1/confirm`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual({});
    req.flush(updated);
  });

  it('should cancel a reservation', () => {
    service.cancelReservation(2).subscribe((res) => {
      expect(res).toBeNull();
    });

    const req = httpMock.expectOne(`${apiUrl}/2`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('should create a reservation', () => {
    const newRes = { propertyId: 20, userId: 10, checkIn: '2025-09-25', checkOut: '2025-09-27' };

    service.createReservation(newRes).subscribe((res) => {
      expect(res).toEqual(newRes);
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newRes);
    req.flush(newRes);
  });

  it('should update reservation status', () => {
    const updatedStatus = { status: 'Cancelled' };

    service.updateStatus(3, 'Cancelled').subscribe((res) => {
      expect(res).toEqual(updatedStatus);
    });

    const req = httpMock.expectOne(`${apiUrl}/3/status`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updatedStatus);
    req.flush(updatedStatus);
  });

  it('should delete a booking', () => {
    service.deleteBooking(4).subscribe((res) => {
      expect(res).toBeNull();
    });

    const req = httpMock.expectOne(`${apiUrl}/4`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
