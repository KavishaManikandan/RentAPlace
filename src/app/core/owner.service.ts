import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OwnerService {
  private apiUrl = 'http://localhost:5258/api/owner';
  
    constructor(private http: HttpClient) {}

  getOwnerBookings(id:any){
    return this.http.get(`${this.apiUrl}/${id}/reservations`);
  }

   getOwnerConversations(id:any){
     return this.http.get(`${this.apiUrl}/${id}/messages`);
   }

}
