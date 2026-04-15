import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-appointment',
  imports: [CommonModule, FormsModule, RouterLink, RouterModule],
  templateUrl: './appointment.html',
  styleUrl: './appointment.css'
})
export class Appointment {

  constructor(private router: Router) {}
  // View state: 'menu' | 'book'
  view: string = 'menu';

  // Book appointment form fields
  searchPatient: string = '';
  selectedPatientId: string = '';
  department: string = '';
  doctor: string = '';
  appointmentDate: string = '';
  appointmentTime: string = '';
  appointmentType: string = '';
  symptoms: string = '';
  isEmergency: boolean = false;

  departments = ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'General Medicine', 'Dermatology'];
  doctors = ['Dr. Smith', 'Dr. Patel', 'Dr. Rao', 'Dr. Kumar', 'Dr. Williams'];
  appointmentTypes = ['In-Person', 'Online Consultation', 'Follow-up', 'Emergency'];

  cards = [
    { icon: 'fa-solid fa-calendar-plus', title: 'Book Appointment', desc: 'Schedule a new appointment', view: 'book' },
    { icon: 'fa-solid fa-user-doctor', title: 'Doctor Availability', desc: 'Check doctor schedules', view: 'availability' },
    { icon: 'fa-solid fa-list-check', title: 'Manage Appointments', desc: 'View, reschedule, or cancel', view: 'manage' },
    { icon: 'fa-solid fa-truck-medical', title: 'Emergency', desc: 'Immediate medical help', view: 'emergency' }
  ];

  setView(v: string) {
    this.view = v;
  }

  onConfirm() {
    console.log('Appointment confirmed');
    this.view = 'menu';
  }

  onReset() {
    this.searchPatient = '';
    this.selectedPatientId = '';
    this.department = '';
    this.doctor = '';
    this.appointmentDate = '';
    this.appointmentTime = '';
    this.appointmentType = '';
    this.symptoms = '';
    this.isEmergency = false;
  }

  goBack() {
    this.view = 'menu';
  }

logout() {

  localStorage.clear();
  sessionStorage.clear();

  this.router.navigate(['/login'],{ replaceUrl: true });
}
}
