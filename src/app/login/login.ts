import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html'
})
export class Login {

  data = {
    username: '',
    password: ''
  };

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  onLogin() {
    this.http.post<any>('https://dummyjson.com/auth/login',
    {
      username: this.data.username.trim(),
      password: this.data.password.trim()
    })
  .subscribe({
    next: (res) => {
      console.log('SUCCESS:', res);
      localStorage.setItem('token', res.accessToken);
      alert('Login successful');
      this.router.navigate(['/dashboard']);
    },
    error: (err) => {
      console.log('ERROR FULL:', err);
      alert('Login failed');
    }
  });
  }
}