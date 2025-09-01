import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Orders, Companies } from 'src/schema';
import { OrderService } from 'src/services/OrderService';
import { UxService } from 'src/services/UxService';

@Component({
    selector: 'app-track-order',
    templateUrl: './track-order.component.html',
    styleUrls: ['./track-order.component.scss'],
    standalone: false
})
export class TrackOrderComponent {
  orderId = '0';
  orderTotal: number = 0;
  order?: Orders;
  company?: Companies;

  constructor(
    private route: ActivatedRoute,
    private uxService: UxService,
    private orderService: OrderService
  ) {
    this.company = this.uxService.state.company;
  }

  ngOnInit(): void {
    // Retrieve order details from route parameters or service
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
