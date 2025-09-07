import { Injectable } from "@angular/core";
import { User } from "../models/user.model";
import {HttpClient} from "@angular/common/http"
@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:5258/api/auth';

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post<User>(`${this.apiUrl}/login`, { email, password });
  }

  register(user: Partial<User>) {
    return this.http.post(`${this.apiUrl}/register`, user);
  }
}
