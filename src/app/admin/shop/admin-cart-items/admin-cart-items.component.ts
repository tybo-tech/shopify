import { Component, Input } from '@angular/core';
import { CartHelper } from 'src/classes/CartHelper';
import { OrderItems } from 'src/schema';

@Component({
    selector: 'app-admin-cart-items',
    templateUrl: './admin-cart-items.component.html',
    styleUrls: ['./admin-cart-items.component.scss'],
    standalone: false
})
export class AdminCartItemsComponent {
  @Input() item?: OrderItems;
  @Input() cartHelper?: CartHelper;get options(){
    return this.item?.options.map(x=>x.value).join(', ')
  }
}
