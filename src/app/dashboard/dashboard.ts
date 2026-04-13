import { Component } from '@angular/core';
import { Auth } from '../auth';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <h2>Dashboard</h2>
    <button (click)="logout()">Logout</button>
  `
})
export class Dashboard {

  constructor(
    private auth: Auth,
    private router: Router,
    private http: HttpClient   // ✅ inject here
  ) {}

  ngOnInit() {
    this.http.get('https://dummyjson.com/auth/me')
      .subscribe({
        next: (res) => {
          console.log('USER DATA:', res);
        },
        error: (err) => {
          console.log('ERROR:', err);
        }
      });
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}