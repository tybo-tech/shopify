import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Categories, Products, initProducts } from 'src/schema';
import { CategoryService } from 'src/services/CategoryService';
import { ProductService } from 'src/services/ProductService';
import { UxService } from 'src/services/UxService';
import { BOOLARRAY } from 'src/settings';
import { createSlug } from 'src/utils.models';

@Component({
    selector: 'app-add-product',
    templateUrl: './add-product.component.html',
    styleUrls: ['./add-product.component.scss'],
    standalone: false
})
export class AddProductComponent {
  BOOLARRAY = BOOLARRAY;
  product: Products = initProducts;
  categories?: Categories[];
  constructor(
    private productService: ProductService,
    private ux: UxService,
    private categoryService: CategoryService
  ) {
    categoryService.list();
    categoryService.$catergory.subscribe((data) => {
      this.categories = data.categories;
    });
  }
  save() {
    if (!this.product) return;
    this.product.slug = createSlug(this.product.name);
    this.ux.load();
    this.product &&
      this.productService.addProduct(this.product).subscribe((data) => {
        setTimeout(() => {
          this.ux.toast('Product added successfuly.', '/admin/list-products');
        }, 500);
      });
  }
}
