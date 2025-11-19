import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signin',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.css']
})
export class SigninComponent {
  email: string = '';
  password: string = '';

  constructor(private router: Router) {}

onLogin() {
  if (this.email.trim() && this.password.trim()) {
    localStorage.setItem('userEmail', this.email);
    this.router.navigate(['/design']);
  } else {
    alert('Please enter both email and password!');
  }
}

}
