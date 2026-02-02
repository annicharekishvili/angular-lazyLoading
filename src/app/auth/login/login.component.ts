import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  name = new FormControl('');
  password = new FormControl('');

  constructor(private auth: AuthenticationService) {}

  login() {
    this.auth.auth(this.name.value, this.password.value);
  }
}
