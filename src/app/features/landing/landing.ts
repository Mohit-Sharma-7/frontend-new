import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [],
  templateUrl: './landing.html'
})
export class LandingComponent {
  constructor(private router: Router) {}

  navigate(role: string): void {
    const routeMap: Record<string, string> = {
      'manager':  '/programmanagerdashboard',
      'officer':  '/officerdashboard',
      'farmer':   '/farmerworkshopdashboard'
    };
    const route = routeMap[role];
    if (route) this.router.navigate([route]);
  }
}
