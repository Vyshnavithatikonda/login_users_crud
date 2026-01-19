import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { UsersPageComponent } from './users/users-page/users-page.component';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'users',
    component: UsersPageComponent,
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: 'login' }
];
