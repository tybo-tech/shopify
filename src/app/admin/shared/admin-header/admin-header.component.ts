import { Component, Input } from '@angular/core';

export interface BreadcrumbItem {
  label: string;
  route?: string;
  active?: boolean;
}

export interface HeaderAction {
  label: string;
  icon?: string;
  route?: string;
  action?: () => void;
  type?: 'primary' | 'secondary' | 'success' | 'danger';
}

@Component({
  selector: 'app-admin-header',
  standalone: false,
  templateUrl: './admin-header.component.html',
  styleUrl: './admin-header.component.scss'
})
export class AdminHeaderComponent {
  @Input() title: string = '';
  @Input() subtitle?: string;
  @Input() breadcrumbs: BreadcrumbItem[] = [];
  @Input() actions: HeaderAction[] = [];

  executeAction(action: HeaderAction) {
    if (action.action) {
      action.action();
    }
  }
  onAdd(){}
  onImport(){}
  onExport(){}
}
