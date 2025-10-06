import { Injectable } from '@angular/core';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { BehaviorSubject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private hubConnection?: HubConnection;
  public notifications$ = new BehaviorSubject<any[]>([]);
  public unreadCount$ = new BehaviorSubject<number>(0);

  constructor(private http: HttpClient, private auth: AuthService) {}

  // تشغيل SignalR
  start() {
    const token = this.auth.getToken();
    if (!token) return;

    this.hubConnection = new HubConnectionBuilder()
      .withUrl(`${environment.apiUrl}/hubs/notifications`, { accessTokenFactory: () => token })
      .withAutomaticReconnect()
      .build();

    this.hubConnection.on('ReceiveNotification', (payload: any) => {
      const current = this.notifications$.value;
      this.notifications$.next([payload, ...current]);
      this.unreadCount$.next(this.unreadCount$.value + 1);
      console.log('Notify', payload);
    });

    this.hubConnection.start().catch((err: any) => console.error('SignalR start error', err));
  }

  stop() {
    this.hubConnection?.stop();
  }

  // جلب الإشعارات غير المقروءة
  getUnread(userId: string) {
    return this.http.get<any[]>(`${environment.apiUrl}/api/notification/unread/${userId}`);
  }

  markAsRead(id: string | undefined) {
    return this.http.post(`${environment.apiUrl}/api/notification/markread/${id}`, {});
  }

  sendToUser(userId: string, model: any) {
    return this.http.post(`${environment.apiUrl}/api/notification/send/${userId}`, model);
  }

  broadcast(model: any) {
    return this.http.post(`${environment.apiUrl}/api/notification/broadcast`, model);
  }
}
