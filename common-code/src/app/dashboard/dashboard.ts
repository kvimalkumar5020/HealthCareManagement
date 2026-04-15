import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  userName: string = '';
  userRole: string = '';

  stats = [
    { icon: 'fa-solid fa-users', value: 0, label: 'Total Patients' },
    { icon: 'fa-solid fa-calendar-check', value: 0, label: 'Appointments' },
    { icon: 'fa-solid fa-user-doctor', value: 0, label: 'Doctors' },
    { icon: 'fa-solid fa-building-columns', value: 0, label: 'Departments' }
  ];

  modules = [
    {
      icon: 'fa-solid fa-user-injured',
      title: 'Patient Management',
      desc: 'Register patients, manage records, and track medical history',
      route: '/patient-management'
    },
    {
      icon: 'fa-solid fa-calendar-check',
      title: 'Appointments',
      desc: 'Book, manage, and track patient appointments',
      route: '/appointment'
    },
    {
      icon: 'fa-solid fa-user-doctor',
      title: 'Doctor Management',
      desc: 'Manage doctor profiles and schedules',
      route: '/dashboard'
    },
    {
      icon: 'fa-solid fa-building-columns',
      title: 'Departments',
      desc: 'Manage hospital departments and facilities',
      route: '/dashboard'
    },
    {
      icon: 'fa-solid fa-chart-line',
      title: 'Reports',
      desc: 'View analytics and generate reports',
      route: '/dashboard'
    },
    {
      icon: 'fa-solid fa-gear',
      title: 'Settings',
      desc: 'Configure system settings and preferences',
      route: '/dashboard'
    }
  ];

  constructor(private router: Router) {}
  logout() {

  localStorage.removeItem('admin');
  sessionStorage.removeItem('admin');

  this.router.navigate(['/login'],{ replaceUrl: true });
}
}
