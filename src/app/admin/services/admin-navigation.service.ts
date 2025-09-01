import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router, NavigationEnd } from '@angular/router';
import { filter, map } from 'rxjs/operators';

export interface NavigationItem {
  id: string;
  label: string;
  icon?: string;
  route?: string;
  children?: NavigationItem[];
  action?: () => void;
  badge?: string;
  badgeType?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
  disabled?: boolean;
  divider?: boolean;
}

export interface NavItem {
  label: string;
  icon: string;
  route?: string;
  action?: () => void;
  children?: NavItem[];
  badge?: string;
  disabled?: boolean;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export interface UserProfile {
  name: string;
  initials: string;
  email?: string;
  avatar?: string;
  role?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AdminNavigationService {
  private sidebarOpenSubject = new BehaviorSubject<boolean>(false);
  private sidebarCollapsedSubject = new BehaviorSubject<boolean>(false);
  private isMobileSubject = new BehaviorSubject<boolean>(false);
  private activeRouteSubject = new BehaviorSubject<string>('');
  private expandedItemsSubject = new BehaviorSubject<Set<string>>(new Set());

  // Public observables
  public sidebarOpen$ = this.sidebarOpenSubject.asObservable();
  public sidebarCollapsed$ = this.sidebarCollapsedSubject.asObservable();
  public isMobile$ = this.isMobileSubject.asObservable();
  public activeRoute$ = this.activeRouteSubject.asObservable();

  // Navigation configuration based on template
  public navigationItems: NavigationItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: 'bi bi-speedometer2',
      route: '/admin/dashboard'
    },
    {
      id: 'orders',
      label: 'Orders',
      icon: 'bi bi-cart',
      route: '/admin/orders'
    },
    {
      id: 'products',
      label: 'Products',
      icon: 'bi bi-box-seam',
      route: '/admin/products'
    },
    {
      id: 'customers',
      label: 'Customers',
      icon: 'bi bi-people',
      route: '/admin/customers'
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: 'bi bi-bar-chart',
      route: '/admin/analytics'
    },
    {
      id: 'discounts',
      label: 'Discounts',
      icon: 'bi bi-tags',
      route: '/admin/discounts'
    },
    {
      id: 'reviews',
      label: 'Reviews',
      icon: 'bi bi-chat-left-text',
      route: '/admin/reviews'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: 'bi bi-gear',
      children: [
        {
          id: 'store-settings',
          label: 'Store Settings',
          icon: 'bi bi-shop',
          route: '/admin/settings/store'
        },
        {
          id: 'payments',
          label: 'Payments',
          icon: 'bi bi-credit-card',
          route: '/admin/settings/payments'
        },
        {
          id: 'users',
          label: 'Users',
          icon: 'bi bi-person-gear',
          route: '/admin/settings/users'
        }
      ]
    },
    {
      id: 'logout',
      label: 'Logout',
      icon: 'bi bi-box-arrow-right',
      action: () => this.logout()
    }
  ];

  constructor(private router: Router) {
    this.initializeService();
  }

  private initializeService(): void {
    // Monitor route changes
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        map(event => (event as NavigationEnd).url)
      )
      .subscribe(url => {
        this.activeRouteSubject.next(url);
      });

    // Check initial mobile state
    this.checkMobileState();

    // Listen for window resize
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', () => {
        this.checkMobileState();
      });
    }
  }

  private checkMobileState(): void {
    if (typeof window !== 'undefined') {
      const isMobile = window.innerWidth <= 768;
      this.isMobileSubject.next(isMobile);

      // Auto-close sidebar on mobile when route changes
      if (isMobile) {
        this.closeSidebar();
      } else {
        this.openSidebar();
      }
    }
  }

  // Sidebar state management
  public toggleSidebar(): void {
    const currentState = this.sidebarOpenSubject.value;
    this.sidebarOpenSubject.next(!currentState);
  }

  public openSidebar(): void {
    this.sidebarOpenSubject.next(true);
  }

  public closeSidebar(): void {
    this.sidebarOpenSubject.next(false);
  }

  public get isSidebarOpen(): boolean {
    return this.sidebarOpenSubject.value;
  }

  public get isMobile(): boolean {
    return this.isMobileSubject.value;
  }

  // Sidebar collapsed state management
  public getSidebarCollapsed(): Observable<boolean> {
    return this.sidebarCollapsedSubject.asObservable();
  }

  public setSidebarCollapsed(collapsed: boolean): void {
    this.sidebarCollapsedSubject.next(collapsed);
  }

  public getMobileState(): Observable<boolean> {
    return this.isMobileSubject.asObservable();
  }

  public setCurrentRoute(route: string): void {
    this.activeRouteSubject.next(route);
  }

  // Navigation items management
  public getNavigationItems(): NavigationItem[] {
    return this.navigationItems;
  }

  // Expanded items management
  public isItemExpanded(itemId: string): boolean {
    return this.expandedItemsSubject.value.has(itemId);
  }

  public toggleExpanded(itemId: string): void {
    const expandedItems = new Set(this.expandedItemsSubject.value);
    if (expandedItems.has(itemId)) {
      expandedItems.delete(itemId);
    } else {
      expandedItems.add(itemId);
    }
    this.expandedItemsSubject.next(expandedItems);
  }

  // Navigation helpers
  public isActiveRoute(route: string): boolean {
    const currentRoute = this.activeRouteSubject.value;
    return currentRoute === route || currentRoute.startsWith(route + '/');
  }

  public navigateTo(item: NavigationItem): void {
    if (item.disabled) {
      return;
    }

    if (item.action) {
      item.action();
    } else if (item.route) {
      this.router.navigate([item.route]);

      // Close sidebar on mobile after navigation
      if (this.isMobile) {
        this.closeSidebar();
      }
    }
  }

  // Get all navigation items flattened
  public getAllNavItems(): NavigationItem[] {
    const flattenItems = (items: NavigationItem[]): NavigationItem[] => {
      return items.reduce((acc: NavigationItem[], item) => {
        acc.push(item);
        if (item.children) {
          acc.push(...flattenItems(item.children));
        }
        return acc;
      }, []);
    };

    return flattenItems(this.navigationItems);
  }

  // Find nav item by route
  public findNavItemByRoute(route: string): NavigationItem | undefined {
    return this.getAllNavItems().find(item => item.route === route);
  }

  // Logout functionality
  private logout(): void {
    // Implement logout logic here
    console.log('Logout functionality');
    // Clear user session, redirect to login, etc.
    this.router.navigate(['/login']);
  }

  // Update navigation badge (for notifications, etc.)
  public updateNavItemBadge(route: string, badge: string | undefined): void {
    const item = this.findNavItemByRoute(route);
    if (item) {
      item.badge = badge;
    }
  }

  // Breadcrumb generation helper
  public generateBreadcrumbs(currentRoute: string): Array<{label: string, route?: string}> {
    const breadcrumbs: Array<{label: string, route?: string}> = [
      { label: 'Home', route: '/admin' }
    ];

    const navItem = this.findNavItemByRoute(currentRoute);
    if (navItem) {
      if (navItem.route) {
        breadcrumbs.push({ label: navItem.label, route: navItem.route });
      } else {
        breadcrumbs.push({ label: navItem.label });
      }
    }

    return breadcrumbs;
  }
}
