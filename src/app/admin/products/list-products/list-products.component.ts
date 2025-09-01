import { Component, ViewEncapsulation } from '@angular/core';
import { HelperClass } from 'src/HelperClass';
import { Products, initProducts } from 'src/schema';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { ProductService } from 'src/services/ProductService';
import { IListItem } from 'src/utils.models';

@Component({
    selector: 'app-list-products',
    templateUrl: './list-products.component.html',
    styleUrls: ['./list-products.component.scss'],
    standalone: false
})
export class ListProductsComponent {
  items?: IListItem<Products>[];
  constructor(
    private productService: ProductService,
    private crud: CrudService
  ) {
    productService.listProducts().subscribe(
      (data) => {
        if (data && data.length) {
          crud.list('categories').subscribe((categories) => {
            this.items = HelperClass.fromProductsToList(data,categories || []);
          })
      
        }
      },
      (error) => {
        console.error('Error fetching products:', error);
      }
    );
  }
  getWeight(item: Products) {
    if (item?.metadata?.weight) {
      return `  <small> <i class="bi bi-box-seam" style="margin-left:2rem"></i> ${item.metadata.weight}  grams</small>`;
    }
    return ``;
  }
  deleteEVent(event: IListItem<Products>) {
    this.crud.delete('products', Number(event.id));
  }
}
