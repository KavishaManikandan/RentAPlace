import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PropertyService } from './property.service';
import { Property } from '../models/property.model';
import { Reservation } from '../models/reservation.model';

describe('PropertyService', () => {
  let service: PropertyService;
  let httpMock: HttpTestingController;
  const apiUrl = 'http://localhost:5258/api/properties';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PropertyService]
    });

    service = TestBed.inject(PropertyService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // check no pending requests
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all properties', () => {
    const mockProperties: Property[] = [
      { id: 1, title: 'Apartment', location: 'Mumbai', pricePerNight: 2000 } as Property,
      { id: 2, title: 'Villa', location: 'Goa', pricePerNight: 5000 } as Property
    ];

    service.getAll().subscribe((res) => {
      expect(res.length).toBe(2);
      expect(res[0].title).toBe('Apartment');
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush(mockProperties);
  });

  it('should fetch property by id', () => {
    const mockProperty: Property = { id: 1, title: 'Apartment', location: 'Mumbai', pricePerNight: 2000 } as Property;

    service.getById(1).subscribe((res) => {
      expect(res).toEqual(mockProperty);
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockProperty);
  });

  it('should make a reservation', () => {
    const reservation: Reservation = { id: 1, propertyId: 1, userId: 10, status:'Pending' } as Reservation;

    service.reserve(reservation).subscribe((res) => {
      expect(res).toEqual(reservation);
    });

    const req = httpMock.expectOne(`${apiUrl}/reserve`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(reservation);
    req.flush(reservation);
  });

  it('should add a property', () => {
    const newProperty: Property = { id: 3, title: 'Cottage', location: 'Shimla', pricePerNight: 3000 } as Property;

    service.addProperty(newProperty).subscribe((res) => {
      expect(res).toEqual(newProperty);
    });

    const req = httpMock.expectOne(`${apiUrl}/add`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newProperty);
    req.flush(newProperty);
  });

  it('should update a property', () => {
    const updatedProperty: Property = { id: 1, title: 'Updated Apartment', location: 'Delhi', pricePerNight: 2500 } as Property;

    service.update(updatedProperty).subscribe((res) => {
      expect(res).toEqual(updatedProperty);
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updatedProperty);
    req.flush(updatedProperty);
  });

  it('should delete a property', () => {
    service.delete(1).subscribe((res) => {
      expect(res).toBeNull();
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null); // server returns no content
  });
});
