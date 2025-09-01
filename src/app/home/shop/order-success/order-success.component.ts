import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CartHelper } from 'src/classes/CartHelper';
import { Companies, Orders } from 'src/schema';
import { OrderService } from 'src/services/OrderService';
import { UxService } from 'src/services/UxService';

@Component({
    selector: 'app-order-success',
    templateUrl: './order-success.component.html',
    styleUrls: ['./order-success.component.scss'],
    standalone: false
})
export class OrderSuccessComponent {
  orderId = '0';
  orderTotal: number = 0;
  cartHelper: CartHelper;
  order?: Orders;
  company?: Companies;

  constructor(
    private route: ActivatedRoute,
    private uxService: UxService,
    private orderService: OrderService
  ) {
    this.cartHelper = this.uxService.state.cartHelper || new CartHelper();
    this.company = this.uxService.state.company;
  }

  ngOnInit(): void {
    // Retrieve order details from route parameters or service
    this.cartHelper.clearOrder();
    this.uxService.updateCartHelper(this.cartHelper);
    this.route.params.subscribe((params) => {
      this.orderId = params['orderId'];
      if (this.orderId && Number(this.orderId) > 0) {
        this.orderService.get(Number(this.orderId)).subscribe((data) => {
          this.order = data;
        });
      }
    });
  }
}
