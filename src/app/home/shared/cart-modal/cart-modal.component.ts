import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CartHelper } from 'src/classes/CartHelper';
import { Orders } from 'src/schema';
import { UxService } from 'src/services/UxService';

@Component({
    selector: 'app-cart-modal',
    templateUrl: './cart-modal.component.html',
    styleUrls: ['./cart-modal.component.scss'],
    standalone: false
})
export class CartModalComponent implements OnInit {
  emptyStateUrl = '/home/categories';
  emptyStateButtonText = 'Start shopping';
  emptyStateButtonTitle = 'Your cart is empty';
  emptyStateButtonBody =
    'You have no items in your cart. Click the button below to start shopping.';

  order?: Orders;
  @Output() closeCart = new EventEmitter<any>();
  cartHelper: CartHelper;
  constructor(private uxService: UxService) {
    this.cartHelper = this.uxService.state.cartHelper || new CartHelper();
  }
  ngOnInit(): void {
    this.cartHelper.loadOrder();
    this.order = this.cartHelper.order;
  }

  closeWithOverlay(e: any) {
    if (e.target?.id === 'cart-modal') this.closeCart.emit();
  }
}
