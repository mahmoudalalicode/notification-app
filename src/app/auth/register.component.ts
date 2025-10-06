import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container mt-4" style="max-width: 400px;">
      <div class="card shadow-sm">
        <div class="card-body">
          <h2 class="card-title text-center mb-4">تسجيل مستخدم جديد</h2>
          <form (ngSubmit)="register()" style="display:grid; gap:12px;">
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
            <input
              class="form-control"
              [(ngModel)]="displayName"
              name="displayName"
              placeholder="الاسم الظاهر"
            />

            <div style="display:flex; justify-content:space-between; align-items:center;">
              <a routerLink="/login">العودة لتسجيل الدخول</a>
              <button type="submit" class="btn btn-primary">تسجيل</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
})
export class RegisterComponent {
  username = '';
  password = '';
  displayName = '';

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    if (!this.username || !this.password) return alert('يرجى ملء الحقول المطلوبة');

    this.auth.register(this.username, this.password, this.displayName).subscribe({
      next: () => {
        alert('تم إنشاء الحساب بنجاح');
        this.router.navigate(['/login']); // بعد التسجيل → صفحة تسجيل الدخول
      },
      error: (err) => alert('فشل إنشاء الحساب: ' + err.error?.message || err.message),
    });
  }
}
