import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../auth'; 
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './signup.html'
})
export class Signup {

  user = {
    name: '',
    email: '',
    password: ''
  };

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  onSignup() {
    this.auth.signup(this.user);
    alert('Signup successful');
    this.router.navigate(['/login']);
  }
}