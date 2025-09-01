// AdminHeaderComponent Usage Examples
// Copy these examples to your admin components

import { BreadcrumbItem, HeaderAction } from './admin-header.component';

// Example 1: Products Page
export class AdminProductsPageExample {
  // Page title and subtitle
  headerTitle = 'Products';
  headerSubtitle = 'Manage your product catalog and inventory';

  // Breadcrumb navigation
  breadcrumbs: BreadcrumbItem[] = [
    {
      label: 'Dashboard',
      route: '/admin',
      icon: 'bi bi-house'
    },
    {
      label: 'Products',
      active: true
    }
  ];

  // Header action buttons
  headerActions: HeaderAction[] = [
    {
      label: 'Export',
      icon: 'bi bi-download',
      type: 'secondary',
      action: () => this.exportProducts()
    },
    {
      label: 'Import',
      icon: 'bi bi-upload',
      type: 'secondary',
      action: () => this.importProducts()
    },
    {
      label: 'Add Product',
      icon: 'bi bi-plus-circle',
      type: 'primary',
      action: () => this.addProduct()
    }
  ];

  // Template usage:
  /*
  <app-admin-header
    [title]="headerTitle"
    [subtitle]="headerSubtitle"
    [breadcrumbs]="breadcrumbs"
    [actions]="headerActions">
  </app-admin-header>
  */

  private exportProducts() {
    console.log('Exporting products...');
  }

  private importProducts() {
    console.log('Importing products...');
  }

  private addProduct() {
    console.log('Adding new product...');
  }
}

// Example 2: Orders Page
export class AdminOrdersPageExample {
  headerTitle = 'Orders';
  headerSubtitle = 'Track and manage customer orders';

  breadcrumbs: BreadcrumbItem[] = [
    {
      label: 'Dashboard',
      route: '/admin',
      icon: 'bi bi-house'
    },
    {
      label: 'Orders',
      active: true
    }
  ];

  headerActions: HeaderAction[] = [
    {
      label: 'Export Orders',
      icon: 'bi bi-file-earmark-spreadsheet',
      type: 'secondary',
      action: () => this.exportOrders()
    },
    {
      label: 'Create Order',
      icon: 'bi bi-plus-lg',
      type: 'primary',
      route: '/admin/orders/create'
    }
  ];

  private exportOrders() {
    console.log('Exporting orders...');
  }
}

// Example 3: Customers Page
export class AdminCustomersPageExample {
  headerTitle = 'Customers';
  headerSubtitle = 'Manage customer accounts and relationships';

  breadcrumbs: BreadcrumbItem[] = [
    {
      label: 'Dashboard',
      route: '/admin',
      icon: 'bi bi-house'
    },
    {
      label: 'Customers',
      active: true
    }
  ];

  headerActions: HeaderAction[] = [
    {
      label: 'Export List',
      icon: 'bi bi-download',
      type: 'secondary',
      action: () => this.exportCustomers()
    },
    {
      label: 'Send Newsletter',
      icon: 'bi bi-envelope',
      type: 'success',
      action: () => this.sendNewsletter()
    },
    {
      label: 'Add Customer',
      icon: 'bi bi-person-plus',
      type: 'primary',
      route: '/admin/customers/create'
    }
  ];

  private exportCustomers() {
    console.log('Exporting customers...');
  }

  private sendNewsletter() {
    console.log('Sending newsletter...');
  }
}

// Example 4: Settings Page (with disabled action)
export class AdminSettingsPageExample {
  headerTitle = 'Settings';
  headerSubtitle = 'Configure your store settings and preferences';

  breadcrumbs: BreadcrumbItem[] = [
    {
      label: 'Dashboard',
      route: '/admin',
      icon: 'bi bi-house'
    },
    {
      label: 'Settings',
      active: true
    }
  ];

  headerActions: HeaderAction[] = [
    {
      label: 'Reset to Defaults',
      icon: 'bi bi-arrow-clockwise',
      type: 'danger',
      action: () => this.resetSettings(),
      disabled: !this.canReset() // Dynamic disabled state
    },
    {
      label: 'Save Changes',
      icon: 'bi bi-check-lg',
      type: 'primary',
      action: () => this.saveSettings()
    }
  ];

  private canReset(): boolean {
    // Add your logic to determine if reset is allowed
    return true;
  }

  private resetSettings() {
    console.log('Resetting settings...');
  }

  private saveSettings() {
    console.log('Saving settings...');
  }
}
