import { Component, Input, OnInit } from '@angular/core';
import { Products } from 'src/schema';
import { HelperClass } from 'src/HelperClass';
import { IListItem } from 'src/utils.models';

@Component({
    selector: 'app-products-card-list',
    templateUrl: './products-card-list.component.html',
    styleUrls: ['./products-card-list.component.scss'],
    standalone: false
})
export class ProductsCardListComponent implements OnInit {
  @Input() products: Products[] = [];
  @Input() showDelete = true;
  @Input() isSmall = true;
  items?: IListItem<Products>[];
  ngOnInit(): void {
    if (this.products.length) {
      this.items = HelperClass.fromProductsToList(this.products,[]);
    }
  }
}
