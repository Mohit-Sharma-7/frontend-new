import { Routes } from '@angular/router';
import { LandingComponent } from './features/landing/landing';
import { ProgrammanagerdashboardComponent } from './features/training/programmanagerdashboard/programmanagerdashboard';
import { OfficerdashboardComponent } from './features/training/officerdashboard/officerdashboard';
import { FarmerworkshopdashboardComponent } from './features/training/farmerworkshopdashboard/farmerworkshopdashboard';
import { ProgramdetailsComponent } from './features/training/programdetails/programdetails';
import { AttendancedetailsComponent } from './features/training/attendancedetails/attendancedetails';

export const routes: Routes = [
  // Landing / Role Selector
  { path: '', component: LandingComponent },

  // Role-Specific Dashboards (Training Module)
  { path: 'programmanagerdashboard', component: ProgrammanagerdashboardComponent },
  { path: 'officerdashboard',         component: OfficerdashboardComponent },
  { path: 'farmerworkshopdashboard',  component: FarmerworkshopdashboardComponent },

  // Program Details (with workshops)
  { path: 'programdetails/:id', component: ProgramdetailsComponent },

  // Attendance Details (officer view)
  { path: 'attendance/:id', component: AttendancedetailsComponent },

  // Fallback — redirect unknown paths to landing
  { path: '**', redirectTo: '' }
];