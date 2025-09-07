import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Reservation } from '../models/reservation.model';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private apiUrl = 'http://localhost:5258/api/reservations';

  constructor(private http: HttpClient) {}

  // Get reservations for a user
  getUserReservations(userId: number): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.apiUrl}/user/${userId}`);
  }

  // Get reservations for owner’s properties
  getOwnerReservations(ownerId: number): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.apiUrl}/owner/${ownerId}`);
  }

  // Confirm reservation
  confirmReservation(reservationId: number): Observable<Reservation> {
    return this.http.put<Reservation>(`${this.apiUrl}/${reservationId}/confirm`, {});
  }

  // Cancel reservation
  cancelReservation(reservationId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${reservationId}`);
  }

  createReservation(reservation: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}`, reservation);
  }

  updateStatus(id: number, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/status`, {status}, {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  deleteBooking(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
