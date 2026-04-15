import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-patient-management',
  imports: [CommonModule, FormsModule, RouterLink, RouterModule ],
  templateUrl: './patient-management.html',
  styleUrl: './patient-management.css'
})
export class PatientManagement {
  activeTab: string = 'register';

  // Register form fields
  patientId: string = 'Auto-generated';
  fullName: string = '';
  aadharNumber: string = '';
  dob: string = '';
  age: string = '';
  gender: string = '';
  bloodGroup: string = '';
  mobileNumber: string = '';
  email: string = '';
  address: string = '';
  city: string = '';
  state: string = '';
  pinCode: string = '';
  medicalHistory: string = '';

  // Emergency contact
  contactName: string = '';
  relationship: string = '';
  contactMobile: string = '';
  alternateMobile: string = '';

  // Insurance
  insuranceProvider: string = '';
  policyNumber: string = '';
  policyStartDate: string = '';
  policyEndDate: string = '';
  coverageAmount: string = '';

  // Search
  searchQuery: string = '';

  genders = ['Male', 'Female', 'Other'];
  bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  setTab(tab: string) {
    this.activeTab = tab;
  }

  calculateAge() {
    if (this.dob) {
      const today = new Date();
      const birth = new Date(this.dob);
      let age = today.getFullYear() - birth.getFullYear();
      const m = today.getMonth() - birth.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
      this.age = age.toString();
    }
  }

  onSavePatient() {
    console.log('Patient saved:', this.fullName);
  }

  onReset() {
    this.fullName = '';
    this.aadharNumber = '';
    this.dob = '';
    this.age = '';
    this.gender = '';
    this.bloodGroup = '';
    this.mobileNumber = '';
    this.email = '';
    this.address = '';
    this.city = '';
    this.state = '';
    this.pinCode = '';
    this.medicalHistory = '';
    this.contactName = '';
    this.relationship = '';
    this.contactMobile = '';
    this.alternateMobile = '';
    this.insuranceProvider = '';
    this.policyNumber = '';
    this.policyStartDate = '';
    this.policyEndDate = '';
    this.coverageAmount = '';
  }

  onSearch() {
    console.log('Searching:', this.searchQuery);
  }
  
  constructor(private router: Router) {}
  logout() {

  localStorage.clear();
  sessionStorage.clear();

  this.router.navigate(['/login'],{ replaceUrl: true });
}
}
