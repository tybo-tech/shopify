import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Orders, Users, initUsers } from 'src/schema';
import { LoginService } from 'src/services/accounts/LoginService ';
import { IValidationModel } from 'src/utils.models';

@Component({
    selector: 'app-checkout-form',
    templateUrl: './checkout-form.component.html',
    styleUrls: ['./checkout-form.component.scss'],
    standalone: false
})
export class CheckoutFormComponent implements OnInit {
  user?: Users;
  @Input() order?: Orders;
  @Input() validations?: IValidationModel;

  @Output() valueChange = new EventEmitter<Users>();
  constructor(private loginService: LoginService) {
    // if(this.formData && !this.formData.metadata){
    //   this.formData = initUsers
    // }

  }
  ngOnInit(): void {
    this.user = this.loginService.getUserSession();
    if (this.user) {
      setTimeout(() => {
        this.valueChange.emit(this.user);
      }, 100);
    }
    if (
      !this.user &&
      this.order &&
      this.order.metadata &&
      this.order.metadata.customer
    ) {
      this.user = this.order.metadata.customer;
    }
    if (!this.user) {
      this.user = initUsers;
    }
  }
}
