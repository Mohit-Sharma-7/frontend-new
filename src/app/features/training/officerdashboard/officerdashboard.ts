import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TrainingService, Workshop } from '../../../core/services/trainingservice';

@Component({
  selector: 'app-officerdashboard',
  standalone: true,
  imports: [CommonModule, DatePipe, RouterLink],
  templateUrl: './officerdashboard.html'
})
export class OfficerdashboardComponent implements OnInit {

  private trainingService = inject(TrainingService);
  private cdr = inject(ChangeDetectorRef);

  assignedWorkshops: Workshop[] = [];
  isLoading = true;

  // ⚠️ TESTING ONLY: Hardcoded Officer ID
  // In production, this would come from an AuthService (e.g., decoded from JWT)
  currentOfficerId = 301;

  ngOnInit(): void {
    this.loadMyWorkshops();
  }

  loadMyWorkshops(): void {
    this.isLoading = true;
    this.trainingService.getWorkshopsByOfficer(this.currentOfficerId).subscribe({
      next: (data) => {
        this.assignedWorkshops = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load officer workshops:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      'Scheduled': 'bg-amber-100 text-amber-800',
      'Completed': 'bg-emerald-100 text-emerald-800',
      'Cancelled': 'bg-red-100 text-red-800'
    };
    return map[status] ?? 'bg-gray-100 text-gray-800';
  }
}