import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TrainingService, Workshop, Participation } from '../../../core/services/trainingservice';

@Component({
  selector: 'app-farmerworkshopdashboard',
  standalone: true,
  imports: [CommonModule, DatePipe, RouterLink],
  templateUrl: './farmerworkshopdashboard.html'
})
export class FarmerworkshopdashboardComponent implements OnInit {

  private trainingService = inject(TrainingService);
  private cdr = inject(ChangeDetectorRef);

  activeTab: 'catalog' | 'registrations' = 'catalog';

  availableWorkshops: Workshop[] = [];
  myRegistrations: Participation[] = [];

  isLoadingCatalog = true;
  isLoadingRegistrations = false;
  isRegistering = false;

  // ⚠️ TESTING ONLY: Hardcoded Farmer ID matching the backend Feign call stub
  currentFarmerId = 401;

  ngOnInit() {
    this.loadAvailableWorkshops();
  }

  setTab(tab: 'catalog' | 'registrations') {
    this.activeTab = tab;
    if (tab === 'catalog' && this.availableWorkshops.length === 0) {
      this.loadAvailableWorkshops();
    } else if (tab === 'registrations' && this.myRegistrations.length === 0) {
      this.loadMyRegistrations();
    }
  }

  loadAvailableWorkshops() {
    this.isLoadingCatalog = true;
    this.trainingService.getActiveWorkshops().subscribe({
      next: (data) => {
        this.availableWorkshops = data;
        this.isLoadingCatalog = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load active workshops:', err);
        this.isLoadingCatalog = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadMyRegistrations() {
    this.isLoadingRegistrations = true;
    this.trainingService.getParticipationByFarmer(this.currentFarmerId).subscribe({
      next: (data) => {
        this.myRegistrations = data;
        this.isLoadingRegistrations = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load registrations:', err);
        this.isLoadingRegistrations = false;
        this.cdr.detectChanges();
      }
    });
  }

  registerForWorkshop(workshopId: number | undefined) {
    if (!workshopId || this.isRegistering) return;

    this.isRegistering = true;
    this.trainingService.registerForWorkshop(workshopId).subscribe({
      next: (participationRecord) => {
        alert('Successfully registered for the Workshop!');
        // Remove from available
        this.availableWorkshops = this.availableWorkshops.filter(w => w.workshopId !== workshopId);
        // Add to registrations if already loaded
        if (this.myRegistrations.length > 0) {
          this.myRegistrations.push(participationRecord);
        }
        this.isRegistering = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Registration failed:', err);
        this.isRegistering = false;
        if (err.status === 409) {
          alert('You are already registered for this workshop!');
        } else {
          alert('Failed to register. Please try again later.');
        }
        this.cdr.detectChanges();
      }
    });
  }

  getStatusClass(status: string): string {
    return status === 'Present' ? 'bg-green-100 text-green-800' :
           status === 'Absent' ? 'bg-red-100 text-red-800' :
           'bg-amber-100 text-amber-800';
  }
}