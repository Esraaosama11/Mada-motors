import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from 'src/environments/environments';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  _JwtHelperService = new JwtHelperService();
  BaseUrl: any = environment.apiUrl;

  constructor(private https: HttpClient) {}

  login(credentials: { identifier: string; password: string }): Observable<any> {
    return this.https.post(this.BaseUrl + 'Auth/login', credentials).pipe(
      tap((res: any) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('refreshToken', res.refreshToken);
        localStorage.setItem('user', JSON.stringify(res.user)); 
      })
    );
  }

  signup(data: { name: string; phoneNumber: string; email: string; password: string }): Observable<any> {
    return this.https.post(this.BaseUrl + 'Auth/register', data);
  }

  UpdateUserProfile(body: any): Observable<any> {
    return this.https.put(this.BaseUrl + 'User/UpdateUserProfile', body);
  }

  refreshToken(body: any): Observable<any> {
    return this.https.post(this.BaseUrl + 'Auth/refresh-token', body);
  }

  isLoggedIn() {
    const token = this.getAccessToken();
    return token ? !this._JwtHelperService.isTokenExpired(token) : false;
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  }

  getAccessToken(): string | null {
    return localStorage.getItem('token');
  }

  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }
  getCurrentUser(): any {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
}
