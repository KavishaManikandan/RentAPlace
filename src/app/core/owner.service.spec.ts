import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { OwnerService } from './owner.service';

describe('OwnerService', () => {
  let service: OwnerService;
  let httpMock: HttpTestingController;
  const apiUrl = 'http://localhost:5258/api/owner';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [OwnerService]
    });

    service = TestBed.inject(OwnerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // ensure no outstanding requests
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch owner bookings', () => {
    const mockResponse = [
      { reservationId: 1, propertyId: 10, guestId: 5, checkIn: '2025-09-10', checkOut: '2025-09-15' }
    ];

    service.getOwnerBookings(123).subscribe((res) => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${apiUrl}/123/reservations`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should fetch owner conversations', () => {
    const mockResponse = [
      { messageId: 1, content: 'Hello', senderId: 2, recipientId: 123 }
    ];

    service.getOwnerConversations(123).subscribe((res) => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${apiUrl}/123/messages`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });
});
