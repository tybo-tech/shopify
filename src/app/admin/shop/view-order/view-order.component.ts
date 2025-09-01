import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CartHelper } from 'src/classes/CartHelper';
import { order_statuses_list } from 'src/order_statuses';
import { Orders } from 'src/schema';
import { OrderService } from 'src/services/OrderService';
import { UxService } from 'src/services/UxService';
import { EmailService } from 'src/services/accounts/EmailService';

@Component({
    selector: 'app-view-order',
    templateUrl: './view-order.component.html',
    styleUrls: ['./view-order.component.scss'],
    standalone: false
})
export class ViewOrderComponent {
  orderId = '0';
  orderTotal: number = 0;
  cartHelper: CartHelper;
  order?: Orders;
  order_statuses_list = order_statuses_list;
  customerDetailsArray: { label: string; value: string }[] = [];
  deliveryInfoArray: { label: string; value: string }[] = [];
  basicInfo: { label: string; value: string }[] = [];
  constructor(
    private route: ActivatedRoute,
    private emailService: EmailService,
    private uxService: UxService,
    private orderService: OrderService
  ) {
    this.cartHelper = this.uxService.state.cartHelper || new CartHelper();
  }

  ngOnInit(): void {
    // Retrieve order details from route parameters or service
    this.route.params.subscribe((params) => {
      this.orderId = params['orderId'];
      if (this.orderId && Number(this.orderId) > 0) {
        this.orderService.get(Number(this.orderId)).subscribe((data) => {
          // data && data.created_at && data.id && this.cartHelper.replace(data);
          this.order = data;
          this.createCustomerDetailsArray();
          this.createDeliveryInfoArray();
        });
      }
    });
  }

  private createCustomerDetailsArray(): void {
    this.customerDetailsArray = [
      { label: 'Name', value: this.order?.metadata.customer.username || '' },
      { label: 'Email', value: this.order?.metadata.customer.email || '' },
      {
        label: 'Phone',
        value: this.order?.metadata.customer.phone_number || '',
      },
      // Add more details as needed
    ];
  }

  private createDeliveryInfoArray(): void {
    this.deliveryInfoArray = [
      {
        label: 'Delivery Method',
        value: this.order?.metadata.deliveryMethod || '',
      },
      {
        label: 'Total Weight',
        value: (this.order?.metadata.weight || 0) + ' (grams)',
      },
    ];
    this.basicInfo = [
      {
        label: 'Order Number',
        value: this.orderNumber,
      },
      {
        label: 'Date placed',
        value: this.order?.created_at || '',
      },
      {
        label: 'Status',
        value: this.order?.status || '',
      },
    ];
  }
  get orderNumber(): string {
    const prefix = 'Order';
    const minIdLength = 3;

    // Ensure the orderId meets the minimum length
    const paddedOrderId = this.order?.id.toString().padStart(minIdLength, '0');

    // Concatenate the prefix and padded orderId
    return `${prefix}-${paddedOrderId}`;
  }
  Number(x: any) {
    return Number(x);
  }
  update() {
    if (!this.order) return;
    if (!this.order.metadata.statuses) this.order.metadata.statuses = [];
    this.order.metadata.statuses.push({
      status: this.order.status,
      date: `${new Date()}`,
      by: 'admin',
      notes: '',
    });
    this.orderService.save(this.order).subscribe((data) => {
      if (data && data.id) {
        alert('Order status updated: ' + this.order?.status);
        const company = this.uxService.state.company;
        const emailApiEndPoint = company?.metadata.emailApiEndPoint;

        emailApiEndPoint &&
          company &&
          company.metadata &&
          company.metadata.noReplyEmail &&
          this.emailService.sendOrderStatusUpdateEmail(
            data,
            company.name,
            company.metadata.noReplyEmail,
            emailApiEndPoint
          );
      }
    });
  }
}
