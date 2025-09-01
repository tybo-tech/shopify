import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UxService } from 'src/services/UxService';
import { LoginService } from 'src/services/accounts/LoginService ';
import { UxModel } from 'src/utils.models';

@Component({
    selector: 'app-admin',
    templateUrl: './admin.component.html',
    styleUrls: ['./admin.component.scss'],
    standalone: false
})
export class AdminComponent {
  menuClasses: string[] = [];
  list = [
    // {
    //   name: 'Overview',
    //   link: '/admin',
    // },
    {
      name: 'Products',
      link: '/admin/list-products',
    },
    {
      name: 'Orders',
      link: '/admin/orders',
    },
    {
      name: 'Customers',
      link: '/admin/customers',
    },
    {
      name: 'Categories',
      link: '/admin/categories',
    },
    {
      name: 'Categories (New)',
      link: '/admin/manage-categories',
    },
    {
      name: 'Brands',
      link: '/admin/brands',
    },
    {
      name: 'Gallery',
      link: '/admin/manage-gallery',
    },
    {
      name: 'Settings',
      link: '/admin/settings',
    },
  ];
  ux?: UxModel;
  constructor(
    private uxService: UxService,
    private router: Router,
    private loginService: LoginService
  ) {
    uxService.$ux.subscribe((data) => {
      this.ux = data;
    });
  }
  closeToast() {
    this.uxService.hideToast();
  }
  toggle() {
    if (this.menuClasses.length) {
      this.menuClasses = [];
      return;
    }
    this.menuClasses = ['open'];
  }
  logout() {
    this.loginService.logout();
    this.router.navigate(['/login']);
  }

  getNavIcon(itemName: string): string {
    const iconMap: { [key: string]: string } = {
      'Products': 'bi-box-seam',
      'Orders': 'bi-receipt',
      'Customers': 'bi-people',
      'Categories': 'bi-tags',
      'Categories (New)': 'bi-tag',
      'Brands': 'bi-award',
      'Gallery': 'bi-images',
      'Settings': 'bi-gear',
      'Overview': 'bi-speedometer2'
    };
    return iconMap[itemName] || 'bi-circle';
  }
}
