import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { filter } from 'rxjs/operators';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { AdminNavigationService, NavigationItem } from '../../services/admin-navigation.service';

@Component({
  selector: 'app-admin-sidebar',
  standalone: false,
  templateUrl: './admin-sidebar.component.html',
  styleUrl: './admin-sidebar.component.scss',
  animations: [
    trigger('slideDown', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-10px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' }))
      ])
    ])
  ]
})
export class AdminSidebarComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  navigationItems: NavigationItem[] = [];
  currentRoute: string = '';
  isCollapsed: boolean = false;
  isMobile: boolean = false;

  constructor(
    private navigationService: AdminNavigationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Initialize navigation items
    this.navigationItems = this.navigationService.getNavigationItems();

    // Subscribe to sidebar state changes
    this.navigationService.getSidebarCollapsed()
      .pipe(takeUntil(this.destroy$))
      .subscribe(collapsed => {
        this.isCollapsed = collapsed;
      });

    this.navigationService.getMobileState()
      .pipe(takeUntil(this.destroy$))
      .subscribe(isMobile => {
        this.isMobile = isMobile;
      });

    // Track current route
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe((event: NavigationEnd) => {
        this.currentRoute = event.url;
        this.navigationService.setCurrentRoute(this.currentRoute);
      });

    // Set initial route
    this.currentRoute = this.router.url;
    this.navigationService.setCurrentRoute(this.currentRoute);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Check if navigation item is active
   */
  isActive(item: NavigationItem): boolean {
    if (!item.route) return false;

    if (item.children && item.children.length > 0) {
      // For parent items, check if any child is active
      return item.children.some(child =>
        child.route && this.currentRoute.startsWith(child.route)
      );
    }

    return this.currentRoute === item.route || this.currentRoute.startsWith(item.route + '/');
  }

  /**
   * Check if parent item should be expanded
   */
  isExpanded(item: NavigationItem): boolean {
    return this.navigationService.isItemExpanded(item.id);
  }

  /**
   * Toggle parent navigation item
   */
  toggleItem(item: NavigationItem): void {
    if (item.children && item.children.length > 0) {
      this.navigationService.toggleExpanded(item.id);
    }
  }

  /**
   * Handle navigation item click
   */
  onNavigationClick(item: NavigationItem, event?: Event): void {
    if (event) {
      event.preventDefault();
    }

    if (item.action) {
      // Execute custom action
      item.action();
    } else if (item.route) {
      // Navigate to route
      this.router.navigate([item.route]);
    }

    if (item.children && item.children.length > 0) {
      this.toggleItem(item);
    }

    // Close sidebar on mobile after navigation
    if (this.isMobile) {
      this.navigationService.setSidebarCollapsed(true);
    }
  }

  /**
   * Toggle sidebar collapse state
   */
  toggleSidebar(): void {
    this.navigationService.toggleSidebar();
  }

  /**
   * Close sidebar (mainly for mobile)
   */
  closeSidebar(): void {
    this.navigationService.setSidebarCollapsed(true);
  }

  /**
   * Get the appropriate icon classes for an item
   */
  getIconClasses(item: NavigationItem): string {
    return item.icon || 'bi bi-circle';
  }

  /**
   * Check if item has children
   */
  hasChildren(item: NavigationItem): boolean {
    return !!(item.children && item.children.length > 0);
  }

  /**
   * Get badge text for item
   */
  getBadgeText(item: NavigationItem): string | null {
    return item.badge || null;
  }

  /**
   * Get badge classes for item
   */
  getBadgeClasses(item: NavigationItem): string {
    const baseClasses = 'nav-badge';
    if (item.badgeType) {
      return `${baseClasses} badge-${item.badgeType}`;
    }
    return `${baseClasses} badge-primary`;
  }
}
