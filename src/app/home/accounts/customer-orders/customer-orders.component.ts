import { Component, Input } from '@angular/core';
import { Orders } from 'src/schema';

@Component({
    selector: 'app-customer-orders',
    templateUrl: './customer-orders.component.html',
    styleUrls: ['./customer-orders.component.scss'],
    standalone: false
})
export class CustomerOrdersComponent {
  @Input() orders?: Orders[];

  // Empty state
  emptyStateUrl = '/home/categories';
  emptyStateButtonText = 'Start shopping';
  emptyStateButtonTitle = 'No orders found';
  emptyStateButtonBody =
    'You have not placed any orders yet. Click the button below to start shopping.';
 
}
