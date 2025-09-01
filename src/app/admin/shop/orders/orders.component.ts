import { Component } from '@angular/core';
import { HelperClass } from 'src/HelperClass';
import { Orders, mapOrderToList } from 'src/schema';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { OrderService } from 'src/services/OrderService';
import { IMAGE_PLACEHOLDER } from 'src/settings';
import { IListItem } from 'src/utils.models';

@Component({
    selector: 'app-orders',
    templateUrl: './orders.component.html',
    styleUrls: ['./orders.component.scss'],
    standalone: false
})
export class OrdersComponent {
  items?: IListItem<Orders>[];
  headings = {
    singlar: 'order',
    plural: 'orders',
  };
  addLink = ``;

  constructor(private crudService: OrderService) {
    crudService.list().subscribe(
      (data) => {
        if (data && data.length) {
          this.items = mapOrderToList(data);
        }
      },
      (error) => {
        console.error('Error fetching list:', error);
      }
    );
  }

}
