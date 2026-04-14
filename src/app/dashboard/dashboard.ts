import { Component } from '@angular/core';
import { Auth } from '../auth';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports:[CommonModule],
  templateUrl:'./dashboard.html' 
})
export class Dashboard {
  constructor(
    private auth: Auth,
    private router: Router,
    private http: HttpClient 
  ) {}
  userData: any = null; 
  ngOnInit() {
    
    this.http.get<any>('https://dummyjson.com/auth/me?time=' + Date.now())
    .subscribe({
        next: (res) => {
          console.log('USER DATA:', res);
          this.userData = res; 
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