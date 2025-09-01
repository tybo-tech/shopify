import { Component, Input } from '@angular/core';

export interface BreadcrumbItem {
  label: string;
  route?: string;
  active?: boolean;
  icon?: string;
}

export interface HeaderAction {
  label: string;
  icon?: string;
  route?: string;
  action?: () => void;
  type?: 'primary' | 'secondary' | 'success' | 'danger';
  disabled?: boolean;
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

  /**
   * Execute the action callback if it exists
   * @param action - The HeaderAction to execute
   */
  executeAction(action: HeaderAction): void {
    if (action.action && !action.disabled) {
      action.action();
    }
  }
}
