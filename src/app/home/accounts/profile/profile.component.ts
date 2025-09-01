import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Orders, Users, mapOrderToList } from 'src/schema';
import { OrderService } from 'src/services/OrderService';
import { UxService } from 'src/services/UxService';
import { LoginService } from 'src/services/accounts/LoginService ';
import { IListItem } from 'src/utils.models';

@Component({
    selector: 'app-profile',
    templateUrl: './profile.component.html',
    styleUrls: ['./profile.component.scss'],
    standalone: false
})
export class ProfileComponent implements OnInit {
  user?: Users;
  orders?: Orders[];
  items?: IListItem<Orders>[];
  constructor(
    private loginService: LoginService,
    private router: Router,
    private orderService: OrderService,
    private uxService: UxService
  ) {}

  ngOnInit(): void {
    this.user = this.loginService.getUserSession();
    if (!this.user) {
      this.router.navigate(['/login/']);
    }
    if (this.user && this.user.id) {
      this.getOrders(this.user.id);
    }
  }
  getOrders(id: number) {
    this.orderService.getOrderByCustomerId(id).subscribe(
      (data) => {
        if (data && data.length) {
          this.orders = data;
          this.items = mapOrderToList(data);
        }
      },
      (error) => {
        console.log(error);
      }
    );
  }
  logout() {
    this.loginService.logout();
    this.router.navigate(['/login']);
  }
}
