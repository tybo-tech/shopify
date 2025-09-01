import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CartHelper } from 'src/classes/CartHelper';
import { Orders } from 'src/schema';
import { UxService } from 'src/services/UxService';

@Component({
    selector: 'app-order-summary',
    templateUrl: './order-summary.component.html',
    styleUrls: ['./order-summary.component.scss'],
    standalone: false
})
export class OrderSummaryComponent {
  @Input() order?: Orders;
  @Output() closeCart = new EventEmitter<any>();
  cartHelper: CartHelper;
  constructor(private uxService: UxService) {
    this.cartHelper = this.uxService.state.cartHelper || new CartHelper();
  }

  ngOnInit(): void {
    if (!this.order) this.order = this.cartHelper.order;
  }

  closeWithOverlay(e: any) {
    if (e.target?.id === 'cart-modal') this.closeCart.emit();
  }
}
