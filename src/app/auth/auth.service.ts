import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly AUTH_KEY = 'isLoggedIn';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<boolean> {
    return this.http.get<any>('assets/data/auth.json').pipe(
      map(credentials => {
        const isValid =
          credentials.username === username &&
          credentials.password === password;

        if (isValid) {
          localStorage.setItem(this.AUTH_KEY, 'true');
        }

        return isValid;
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.AUTH_KEY);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem(this.AUTH_KEY) === 'true';
  }
}
