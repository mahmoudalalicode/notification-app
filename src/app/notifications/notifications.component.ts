import { Component, OnInit, OnDestroy } from '@angular/core';
import { NotificationService } from '../services/notification.service';
import { AuthService } from '../services/auth.service';
import { Subscription } from 'rxjs';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  providers: [DatePipe],
  template: `
    <h2 class="title">الإشعارات</h2>

    <div class="list">
      <div *ngFor="let n of notifications" class="tile" [class.unread]="!n.isRead" (click)="openNotification(n)">
        <div class="tile-header">
          <b class="title-text">{{ n.title }}</b>
          <small class="date-text">{{ n.createdAt | date:'short' }}</small>
        </div>
        <div class="tile-body">{{ n.body }}</div>
      </div>

      <div *ngIf="notifications.length === 0" class="empty">
        لا توجد إشعارات
      </div>
    </div>
  `,
  styles: [
    `
    h2.title {
      text-align: center;
      color: #333;
      margin-bottom: 16px;
    }

    .list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-width: 600px;
      margin: 0 auto;
    }

    .tile {
      padding: 14px;
      border-radius: 10px;
      border: 1px solid #ccc;
      background: #f9f9f9;
      cursor: pointer;
      transition: all 0.2s;
    }

    .tile.unread {
      background: #e0f3ff;
      border-color: #3399ff;
    }

    .tile:hover {
      background: #f1f1f1;
    }

    .tile-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 6px;
    }

    .title-text {
      font-size: 16px;
      color: #222;
    }

    .date-text {
      font-size: 12px;
      color: #666;
    }

    .tile-body {
      font-size: 14px;
      color: #444;
    }

    .empty {
      text-align: center;
      color: #999;
      font-style: italic;
      margin-top: 12px;
    }
    `
  ]
})
export class NotificationsComponent implements OnInit, OnDestroy {
  notifications: any[] = [];
  unreadCount = 0;

  private subs: Subscription[] = [];

  constructor(private notificationService: NotificationService, private auth: AuthService) {}

  ngOnInit() {
    const userId = this.auth.getUserId();

    // جلب الإشعارات غير المقروءة مباشرة
    this.notificationService.getUnread(userId ?? '').subscribe({
      next: (res) => {
        this.notifications = res;
        this.unreadCount = res.filter(n => !n.isRead).length;
        this.notificationService.notifications$.next(res);
        this.notificationService.unreadCount$.next(this.unreadCount);
      },
      error: (err) => console.error('Error fetching unread notifications', err)
    });

    // تشغيل SignalR لتلقي الإشعارات
    this.notificationService.start();

    // الاشتراك لتحديث الإشعارات بشكل مباشر
    this.subs.push(
      this.notificationService.notifications$.subscribe(notifs => {
        this.notifications = notifs;
        this.unreadCount = notifs.filter(n => !n.isRead).length;
        this.notificationService.unreadCount$.next(this.unreadCount);
      })
    );
  }

  openNotification(notif: any) {
    this.markRead(notif);
    console.log('Open notification:', notif);
  }

  markRead(notif: any) {
    if (!notif.isRead) {
      this.notificationService.markAsRead(notif.id).subscribe(() => {
        notif.isRead = true;
        this.unreadCount = this.notifications.filter(n => !n.isRead).length;
        this.notificationService.unreadCount$.next(this.unreadCount);
      });
    }
  }

  ngOnDestroy() {
    this.notificationService.stop();
    this.subs.forEach(s => s.unsubscribe());
  }
}
