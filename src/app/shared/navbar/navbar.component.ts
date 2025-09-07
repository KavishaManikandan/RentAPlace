import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit{
   isLoggedIn = false;
   isOwner=false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.checkLoginStatus();
  }

  checkLoginStatus() {
    this.isLoggedIn = !!localStorage.getItem('token');
    this.isOwner = localStorage.getItem('role') === 'Owner';
  }

  logout() {
    localStorage.clear();
    this.isLoggedIn = false;
    this.isOwner=false;
    this.router.navigate(['/auth/login']);
  }
}
