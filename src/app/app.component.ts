import { Component, OnInit } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NotificationService } from './services/notification.service';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <header *ngIf="auth.isAuthenticated()" class="header">
      <div class="brand">
        <span class="dot"></span>
        <span>مركز الإشعارات</span>
      </div>
      <button class="logout-btn" (click)="logout()">تسجيل الخروج</button>
    </header>

    <main class="container">
      <router-outlet></router-outlet>
    </main>
  `
})
export class AppComponent implements OnInit {
  constructor(
    public notif: NotificationService,
    public auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    if (this.auth.isAuthenticated()) {
      this.notif.start();
    }
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
