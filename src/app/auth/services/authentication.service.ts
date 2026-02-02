import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environments.development';

@Injectable()
export class AuthenticationService {
  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  auth(username: string | null, password: string | null) {
    this.http
      .get<User[]>(`${environment.apiUrl}/users`)
      .pipe(
        map((users) =>
          users.find((u) => u.username == username && u.password == password),
        ),
      )
      .subscribe((user) => {
        if (user) {
          this.router.navigate(['dashboard']);
          localStorage.setItem('token', user.token);
          localStorage.setItem('isAdmin', (user.isAdmin as boolean).toString());
        } else {
          alert('invalid username or password');
        }
      });
  }
}

export interface User {
  username: string;
  password: string;
  token: string;
  isAdmin: boolean;
}
