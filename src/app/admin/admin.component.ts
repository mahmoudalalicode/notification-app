import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../app/services/admin.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Role } from '../auth/role.enum';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  imports: [CommonModule, FormsModule],
})
export class AdminComponent implements OnInit {
  users: any[] = [];
  newUsername = '';
  newPassword = '';
  newDisplayName = '';
  newRole: Role = Role.User; // قيمة رقمية: 0 = User, 1 = Admin

  notifTitle = '';
  notifBody = '';

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.loadUsers();
  }

  // تحميل كل المستخدمين
  loadUsers() {
    this.adminService.getAllUsers().subscribe(res => this.users = res);
  }

  // حذف مستخدم
  deleteUser(id: string) {
    if (!confirm('هل أنت متأكد من حذف هذا المستخدم؟')) return;
    this.adminService.deleteUser(id).subscribe(() => this.loadUsers());
  }

  // إنشاء مستخدم جديد
  createUser() {
    if (!this.newUsername || !this.newPassword) {
      return alert('يرجى ملء الحقول المطلوبة');
    }

    this.adminService.createUser(this.newUsername, this.newPassword, this.newRole, this.newDisplayName)
      .subscribe(() => {
        alert('تم إنشاء المستخدم ✅');
        this.newUsername = '';
        this.newPassword = '';
        this.newDisplayName = '';
        this.newRole = Role.User;
        this.loadUsers();
      });
  }

  // إرسال إشعار عام لجميع المستخدمين
  sendBroadcast() {
    if (!this.notifTitle || !this.notifBody) return alert('أدخل العنوان والمحتوى');

    this.adminService.broadcastNotification(this.notifTitle, this.notifBody)
      .subscribe(() => {
        alert('تم إرسال الإشعار لجميع المستخدمين ✅');
        this.notifTitle = '';
        this.notifBody = '';
      });
  }
}
