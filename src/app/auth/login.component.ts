import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container mt-4" style="max-width: 400px;">
      <div class="card shadow-sm">
        <div class="card-body">
          <h2 class="card-title text-center mb-4">تسجيل الدخول</h2>
          <form (ngSubmit)="login()" style="display:grid; gap:12px;">
            <input
              class="form-control"
              [(ngModel)]="username"
              name="username"
              placeholder="اسم المستخدم"
              required
            />
            <input
              class="form-control"
              [(ngModel)]="password"
              name="password"
              type="password"
              placeholder="كلمة المرور"
              required
            />

            <div style="display:flex; justify-content:space-between; align-items:center;">
              <a routerLink="/register">إنشاء حساب جديد</a>
              <button type="submit" class="btn btn-primary">دخول</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(
    private auth: AuthService,
    private notif: NotificationService,
    private router: Router
  ) {}

  login() {
    if (!this.username || !this.password) return alert('يرجى ملء الحقول المطلوبة');

    this.auth.login(this.username, this.password).subscribe({
      next: (res: any) => {
        if (!res?.token) return alert('اسم المستخدم أو كلمة المرور غير صحيحة');

        // تخزين التوكن والـ userId والـ role
        localStorage.setItem('app_token', res.token);
        localStorage.setItem('app_userid', res.id);
        localStorage.setItem('app_role', res.role);

        // تشغيل إشعارات SignalR
        this.notif.start();

        // توجيه حسب الدور
        if (res.role === 'Admin') this.router.navigate(['/admin']);
        else this.router.navigate(['/notifications']);
      },
      error: () => alert('فشل تسجيل الدخول'),
    });
  }
}
