import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login.component';
import { RegisterComponent } from './auth/register.component';
import { NotificationsComponent } from './notifications/notifications.component';

import { AdminComponent } from './admin/admin.component';

import { AdminGuard } from './services/admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'notifications', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'notifications', component: NotificationsComponent },
  { path: 'admin', component: AdminComponent, canActivate: [AdminGuard] }, // حماية صفحة الأدمن
];

