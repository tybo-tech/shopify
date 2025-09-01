import { Component } from '@angular/core';
import { BreadcrumbItem, HeaderAction } from '../shared/admin-header/admin-header.component';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
    standalone: false
})
export class DashboardComponent {

  // Example header configuration
  headerActions: HeaderAction[] = [
    {
      label: 'Add New',
      icon: 'bi-plus-lg',
      type: 'primary',
      action: () => this.addNew()
    },
    {
      label: 'Export Data',
      icon: 'bi-download',
      type: 'secondary',
      action: () => this.exportData()
    },
    {
      label: 'Settings',
      icon: 'bi-gear',
      type: 'secondary',
      action: () => this.openSettings()
    }
  ];

  breadcrumbs: BreadcrumbItem[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Dashboard', active: true }
  ];

  // Example action methods
  addNew(): void {
    console.log('Adding new item...');
    // Navigate to add form or open modal
  }

  exportData(): void {
    console.log('Exporting data...');
    // Handle data export
  }

  openSettings(): void {
    console.log('Opening settings...');
    // Navigate to settings page
  }
}
