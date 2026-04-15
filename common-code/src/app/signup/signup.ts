import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
  fullName: string = '';
  username: string = '';
  mobile: string = '';
  email: string = '';
  role: string = '';
  password: string = '';
  confirmPassword: string = '';

  onRegister() {
    console.log('Register:', this.fullName, this.email, this.role);
  }
}
