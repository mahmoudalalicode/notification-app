import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';
import { Role } from '../auth/role.enum';

@Injectable({ providedIn: 'root' })
export class AdminService {
  constructor(private http: HttpClient, private auth: AuthService) {}

  getAllUsers() {
    return this.http.get<any[]>(`${environment.apiUrl}/api/auth`, {
      headers: { Authorization: `Bearer ${this.auth.getToken()}` }
    });
  }

  getUserById(id: string) {
    return this.http.get<any>(`${environment.apiUrl}/api/auth/${id}`, {
      headers: { Authorization: `Bearer ${this.auth.getToken()}` }
    });
  }

  deleteUser(id: string) {
    return this.http.delete(`${environment.apiUrl}/api/auth/${id}`, {
      headers: { Authorization: `Bearer ${this.auth.getToken()}` }
    });
  }

  createUser(username: string, password: string, role: Role, displayName?: string) {
    const body = {
      username,
      password,
      displayName,
      role // يمكن أن يكون رقم أو نص إذا حبيت
    };
  
    console.log("📤 JSON المرسل:", body);
  
    return this.http.post(`${environment.apiUrl}/api/auth/register`, body, {
      headers: { Authorization: `Bearer ${this.auth.getToken()}` }
    });
  
  
    console.log("📤 JSON المرسل:", body);
  
    return this.http.post(`${environment.apiUrl}/api/auth/register`, body, {
      headers: { Authorization: `Bearer ${this.auth.getToken()}` }
    });
  }
  
  broadcastNotification(title: string, body: string, type: string = "info", data?: any) {
    const model = { title, body, type, data };
    return this.http.post(`${environment.apiUrl}/api/notification/broadcast`, model, {
      headers: { Authorization: `Bearer ${this.auth.getToken()}` }
    });
  }
}
