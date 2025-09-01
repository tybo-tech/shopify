import { Component, Input, ViewEncapsulation } from '@angular/core';
import { CartHelper } from 'src/classes/CartHelper';
import { OrderItems } from 'src/schema';

@Component({
    selector: 'app-cart-item',
    templateUrl: './cart-item.component.html',
    styleUrls: ['./cart-item.component.scss'],
    encapsulation: ViewEncapsulation.None,
    standalone: false
})
export class CartItemComponent {
  @Input() item?: OrderItems;
  @Input() canEdit = true;
  @Input() cartHelper?: CartHelper;
  get options() {
    let options = `<div class="d-flex gap-1 options">`
     this.item?.options.forEach((x) => {
      if (x.value.includes('https')) {
        options+= `<img src="${x.value}" class="sm-img" style="width:.5rem"/>`
      } else {
        options+= `<h6>${x.value}</h6>`

      }
    });
    options+= '</div>'
    return options
  }
}
