import { Injectable } from "@angular/core";
import { Property } from "../models/property.model";
import { Reservation } from "../models/reservation.model";
import{HttpClient} from "@angular/common/http"
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root' })
export class PropertyService {
  private apiUrl = 'http://localhost:5258/api/properties';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<Property[]>(this.apiUrl);
  }

  getById(id: number) {
    return this.http.get<Property>(`${this.apiUrl}/${id}`);
  }

  reserve(reservation: Reservation) {
    return this.http.post(`${this.apiUrl}/reserve`, reservation);
  }

  addProperty(property: Property): Observable<Property> {
    return this.http.post<Property>(`${this.apiUrl}/add`, property);
  }
  update(property: Property): Observable<Property> {
    return this.http.put<Property>(`${this.apiUrl}/${property.id}`, property);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }


}

