import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  errorMsg = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    this.errorMsg = '';
    this.authService.login(this.email, this.password).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.token || '');
        localStorage.setItem('role', res.user.role);
        localStorage.setItem('id', res.user.userId);
        window.location.reload();
        this.router.navigate(['/']);
      },
      error: () => {
        this.errorMsg = 'Invalid credentials';
      }
    });
  }
}
