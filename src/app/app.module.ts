import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { NotificationsComponent } from './notifications/notifications.component';
import { LoginComponent } from './auth/login.component';

import { AuthService } from './services/auth.service';
import { NotificationService } from './services/notification.service';

@NgModule({
  imports: [BrowserModule, HttpClientModule, FormsModule],
  providers: [AuthService, NotificationService],
})
export class AppModule {}
