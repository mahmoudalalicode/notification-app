import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  tokenKey = 'app_token';
  userIdKey = 'app_userid';
  roleKey = 'app_role'; // لتخزين الدور

  constructor(private http: HttpClient) {}

  register(username: string, password: string, displayName?: string) {
    return this.http.post<any>(`${environment.apiUrl}/api/Auth/register`, { username, password, displayName });
  }

  login(username: string, password: string) {
    return this.http.post<any>(`${environment.apiUrl}/api/Auth/login`, { username, password }).pipe(
      tap((res) => {
        if (res?.token) {
          localStorage.setItem(this.tokenKey, res.token);
          localStorage.setItem(this.userIdKey, res.id);
          localStorage.setItem(this.roleKey, res.role); // تخزين الدور
        }
      })
    );
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userIdKey);
    localStorage.removeItem(this.roleKey);
  }

  getToken() {
    return localStorage.getItem(this.tokenKey);
  }

  getUserId() {
    return localStorage.getItem(this.userIdKey);
  }

  getRole() {
    return localStorage.getItem(this.roleKey);
  }

  isAuthenticated() {
    return !!this.getToken();
  }

  isAdmin() {
    return this.getRole() === 'Admin';
  }
}
