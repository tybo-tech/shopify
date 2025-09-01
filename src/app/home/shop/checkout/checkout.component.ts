import { Component } from '@angular/core';
import { RadioButtonInput } from '../../shared/radio-button/radio-button.component';
import { CartHelper } from 'src/classes/CartHelper';
import { OrderService } from 'src/services/OrderService';
import { BASE, ORDER_CANCEL, ORDER_SUCESS } from 'src/settings';
import { PaymentService } from 'src/services/payment.service';
import { UxService } from 'src/services/UxService';
import { ActivatedRoute, Router } from '@angular/router';
import { Companies, Orders, Users, initUsers } from 'src/schema';
import { EmailService } from 'src/services/accounts/EmailService';
import { LoginService } from 'src/services/accounts/LoginService ';
import { IValidationModel, initValidations } from 'src/utils.models';
import { order_statuses } from 'src/order_statuses';

@Component({
    selector: 'app-checkout',
    templateUrl: './checkout.component.html',
    styleUrls: ['./checkout.component.scss'],
    standalone: false
})
export class CheckoutComponent {
  showPopup = false;
  closePopup() {
    this.showPopup = false;
  }
  initCheckoutFormData = initUsers;
  orderId = 0;
  validations: IValidationModel = {
    ...initValidations,
  };
  returnUrls = {
    shopingSuccesfulUrl: '',
    paymentCallbackUrl: '',
    paymentCancelledUrl: '',
  };

  deliveryOptions: RadioButtonInput[] = [
    { value: 'delivery', label: '<i class="bi bi-truck"></i> Delivery' },
    { value: 'pickup', label: '<i class="bi bi-person-walking"></i> Pick Up' },
  ];
  paymentOptions: RadioButtonInput[] = [
    {
      value: 'online',
      label: '<i class="bi bi-lock"></i> Online payment',
    },
    { value: 'tranfer', label: '<i class="bi bi-wallet2"></i> Direct tranfer' },
  ];
  company: Companies | undefined;
  cartHelper: CartHelper;
  user?: Users;
  constructor(
    private orderService: OrderService,
    private paymentService: PaymentService,
    private uxService: UxService,
    private emailService: EmailService,
    private router: Router,
    private loginService: LoginService,
    private route: ActivatedRoute
  ) {
    this.cartHelper = this.uxService.state.cartHelper || new CartHelper();
    this.route.params.subscribe((params) => {
      this.user = this.loginService.getUserSession();
      uxService.$ux.subscribe((data) => {
        this.company = data.company;
        if (this.company && this.company.metadata.webUrl) {
          const base = this.company.metadata.webUrl;
          this.returnUrls.shopingSuccesfulUrl = `${base}/${ORDER_SUCESS}`;
          this.returnUrls.paymentCancelledUrl = `${base}/${ORDER_CANCEL}`;
          this.returnUrls.paymentCallbackUrl = `${base}/home/payment-callback`;
        }
      });
      this.orderId = params['id'] || '0';
      if (this.orderId && Number(this.orderId) > 0) {
        orderService.get(Number(this.orderId)).subscribe((data) => {
          data && data.created_at && data.id && this.cartHelper.replace(data);
        });
      }
    });
  }
  resetValidation() {
    this.validations = {
      ...initValidations,
    };
  }
  placeOrder() {
    this.resetValidation();
    if (!this.cartHelper.order || !this.company) return;
    if (!this.isOrderValid()) return;
    this.uxService.load();
    this.cartHelper.order.status = order_statuses.order_placed;
    this.cartHelper.order.prefix = this.company.metadata.orderPrefix || 'Order #';
    this.orderService.save(this.cartHelper.order).subscribe((data) => {
      if (data && data.id) {
        this.cartHelper.replace(data);
        this.returnUrls.shopingSuccesfulUrl = `${BASE}/${ORDER_SUCESS}/${data.id}`;
        this.returnUrls.paymentCancelledUrl = `${BASE}/${ORDER_CANCEL}/${data.id}`;
        this.returnUrls.paymentCallbackUrl = `${BASE}/home/payment-callback`;
        if (data.payment_method === 'tranfer') {
          this.payWithTransfer(data.id, data);
        } else {
          // this.payWithPayfast();
          this.payWithYoco();
        }
      }
    });
  }
  isOrderValid() {
    let isValid = true;
    if (!this.cartHelper.order) return false;
    if (!this.cartHelper.order.metadata.delivery) {
      this.validations.deliveryError = 'Please select a delivery method';
      isValid = false;
    }
    if (!this.cartHelper.order.metadata.customer?.username) {
      this.validations.name = 'Name is required';
      isValid = false;
    }
    if (!this.cartHelper.order.metadata.customer?.email) {
      this.validations.email = 'Email is required';
      isValid = false;
    }
    if (!this.cartHelper.order.metadata.customer?.phone_number) {
      this.validations.phone = 'Phone is required';
      isValid = false;
    }
    if (!this.cartHelper.order.metadata.customer?.address_line_1) {
      this.validations.addressLine1 = 'Address is required';
      isValid = false;
    }

    if (!this.cartHelper.order.metadata.customer?.city) {
      this.validations.city = 'City is required';
      isValid = false;
    }

    return isValid;
  }
  payWithPayfast() {
    setTimeout(() => {
      const link = document.getElementById('payfast-link') as HTMLAnchorElement;
      link?.click();
    }, 2);
  }
  payWithYoco() {
    const key = this.company?.metadata.enableDemoMode
      ? this.company?.metadata.yocoPaymentKeySandBox
      : this.company?.metadata.yocoPaymentKeyLive;
    this.paymentService.doPay(
      key || '',
      this.returnUrls.paymentCancelledUrl,
      this.returnUrls.shopingSuccesfulUrl,
      this.cartHelper.order?.total_price.toString() || ''
    );
  }
  payWithTransfer(id: number, order: Orders) {
    this.uxService.stopLoad();
    this.send(order);
    this.router.navigate([`/${ORDER_SUCESS}/${id}`]);
  }

  send(order: Orders) {
    if (
      this.company &&
      this.company.metadata.noReplyEmail &&
      order.metadata.customer.email
    ) {
      const companyName = this.company.name;
      const noReplyEmail = this.company.metadata.noReplyEmail;
      const companyEmail = this.company.email;
      const customerEmail = order.metadata.customer.email;
      const customerName = order.metadata.customer.username;

      this.emailService.sendOrderPlacedEmailForCustomer(
        customerEmail,
        customerName,
        noReplyEmail,
        companyName,
        order,
        this.company
      );
      const emailApiEndPoint = this.company.metadata.emailApiEndPoint;
      emailApiEndPoint && this.emailService.sendAdminNotification(
        companyEmail,
        'Admin',
        noReplyEmail,
        companyName,
        order,
        emailApiEndPoint
      );
    }
  }
}
