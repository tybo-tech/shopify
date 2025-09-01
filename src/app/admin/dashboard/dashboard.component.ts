import { Component } from '@angular/core';
import { BreadcrumbItem, HeaderAction } from '../shared/admin-header/admin-header.component';

export interface StatCard {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative';
  icon: string;
  bgClass: string;
}

export interface OrderItem {
  id: string;
  orderNumber: string;
  time: string;
  amount: string;
}

export interface ProductItem {
  name: string;
  category: string;
  stock: number;
  stockLevel: 'high' | 'medium' | 'low';
  icon: string;
}

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
    standalone: false
})
export class DashboardComponent {

  // Header Configuration
  headerTitle = 'E-Commerce Dashboard';
  headerSubtitle = "Welcome back, Sarah! Here's what's happening with your store today.";

  breadcrumbs: BreadcrumbItem[] = [
    {
      label: 'Home',
      route: '/admin',
      icon: 'bi bi-house'
    },
    {
      label: 'Dashboard',
      active: true
    }
  ];

  headerActions: HeaderAction[] = [
    {
      label: 'Notifications',
      icon: 'bi bi-bell',
      type: 'secondary',
      action: () => this.openNotifications()
    },
    {
      label: 'Add Product',
      icon: 'bi bi-plus-circle',
      type: 'primary',
      action: () => this.addProduct()
    }
  ];

  // Dashboard Stats Data
  stats: StatCard[] = [
    {
      title: 'Total Revenue',
      value: '$24,265',
      change: '12.5% from last week',
      changeType: 'positive',
      icon: 'bi bi-currency-dollar',
      bgClass: 'bg-blue'
    },
    {
      title: 'Orders',
      value: '1,426',
      change: '8.2% from last week',
      changeType: 'positive',
      icon: 'bi bi-cart-check',
      bgClass: 'bg-green'
    },
    {
      title: 'Customers',
      value: '3,248',
      change: '5.7% from last week',
      changeType: 'positive',
      icon: 'bi bi-people',
      bgClass: 'bg-orange'
    },
    {
      title: 'Conversion Rate',
      value: '4.2%',
      change: '1.3% from last week',
      changeType: 'negative',
      icon: 'bi bi-graph-up',
      bgClass: 'bg-purple'
    }
  ];

  // Recent Orders Data
  recentOrders: OrderItem[] = [
    { id: '1', orderNumber: 'Order #3245', time: 'Today, 10:24 AM', amount: '$145.99' },
    { id: '2', orderNumber: 'Order #3244', time: 'Today, 9:12 AM', amount: '$89.50' },
    { id: '3', orderNumber: 'Order #3243', time: 'Today, 8:47 AM', amount: '$215.00' },
    { id: '4', orderNumber: 'Order #3242', time: 'Yesterday, 4:32 PM', amount: '$52.75' },
    { id: '5', orderNumber: 'Order #3241', time: 'Yesterday, 2:18 PM', amount: '$178.99' }
  ];

  // Popular Products Data
  popularProducts: ProductItem[] = [
    { name: 'Premium Watch', category: 'Accessories', stock: 42, stockLevel: 'high', icon: 'bi bi-watch' },
    { name: 'Smartphone X', category: 'Electronics', stock: 18, stockLevel: 'medium', icon: 'bi bi-phone' },
    { name: 'Wireless Earbuds', category: 'Audio', stock: 7, stockLevel: 'low', icon: 'bi bi-earbuds' },
    { name: 'Leather Backpack', category: 'Fashion', stock: 56, stockLevel: 'high', icon: 'bi bi-bag' },
    { name: 'Coffee Maker', category: 'Home', stock: 12, stockLevel: 'medium', icon: 'bi bi-cup-hot' }
  ];

  // Action Methods
  openNotifications(): void {
    console.log('Opening notifications...');
    // Handle notifications
  }

  addProduct(): void {
    console.log('Adding new product...');
    // Navigate to add product page
  }

  filterRevenue(): void {
    console.log('Filtering revenue data...');
    // Handle revenue filtering
  }

  viewAllOrders(): void {
    console.log('Viewing all orders...');
    // Navigate to orders page
  }

  viewAllProducts(): void {
    console.log('Viewing all products...');
    // Navigate to products page
  }

  getStockClass(level: string): string {
    switch (level) {
      case 'high': return 'high-stock';
      case 'medium': return 'medium-stock';
      case 'low': return 'low-stock';
      default: return '';
    }
  }
}
