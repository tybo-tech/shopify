import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { AdminNavigationService } from '../../services/admin-navigation.service';

@Component({
  selector: 'app-admin-layout',
  standalone: false,
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss'
})
export class AdminLayoutComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  isSidebarCollapsed: boolean = false;
  isMobile: boolean = false;

  constructor(private navigationService: AdminNavigationService) {}

  ngOnInit(): void {
    // Subscribe to sidebar state changes
    this.navigationService.getSidebarCollapsed()
      .pipe(takeUntil(this.destroy$))
      .subscribe(collapsed => {
        this.isSidebarCollapsed = collapsed;
      });

    this.navigationService.getMobileState()
      .pipe(takeUntil(this.destroy$))
      .subscribe(isMobile => {
        this.isMobile = isMobile;
      });

    // Check initial mobile state
    this.checkMobileState();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    this.checkMobileState();
  }

  private checkMobileState(): void {
    if (typeof window !== 'undefined') {
      const isMobile = window.innerWidth <= 768;
      if (this.isMobile !== isMobile) {
        this.navigationService.setSidebarCollapsed(isMobile);
      }
    }
  }

  /**
   * Handle sidebar toggle from mobile menu
   */
  onSidebarToggle(): void {
    this.navigationService.toggleSidebar();
  }

  /**
   * Close sidebar when clicking on overlay
   */
  onOverlayClick(): void {
    if (this.isMobile) {
      this.navigationService.setSidebarCollapsed(true);
    }
  }
}
