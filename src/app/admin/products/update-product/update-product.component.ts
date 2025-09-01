import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Categories, Products, Variation } from 'src/schema';
import { CategoryService } from 'src/services/CategoryService';
import { ProductService } from 'src/services/ProductService';
import { UxService } from 'src/services/UxService';
import { BOOLARRAY, VARIATION_TYPES, PRODUCT_TYPES } from 'src/settings';
import { createSlug } from 'src/utils.models';

@Component({
    selector: 'app-update-product',
    templateUrl: './update-product.component.html',
    styleUrls: ['./update-product.component.scss'],
    standalone: false
})
export class UpdateProductComponent {
  productId = 0;
  BOOLARRAY = BOOLARRAY;
  product?: Products;
  VARIATION_TYPES = VARIATION_TYPES;
  PRODUCT_TYPES = PRODUCT_TYPES;
  constructor(
    private productService: ProductService,
    private ux: UxService,

    private route: ActivatedRoute
  ) {
    this.route.params.subscribe((params) => {
      this.productId = Number(params['id']);
      productService.getProduct(this.productId).subscribe((data) => {
        this.product = data;
        if (this.product && !this.product.metadata) {
          this.product.metadata = { options: [], weight: 0, type: 'simple' };
        }
        if(!this.product.metadata.images) this.product.metadata.images = [];
      });
    });

  }
  save() {
    if (!this.product) return;
    this.product.slug = createSlug(this.product.name);
    this.product.slug += `-${this.product.id}`;
    this.ux.load();
    let { options } = this.product.metadata;
    options = options.filter((x) => x.name);
    options.forEach((x) => (x.options = x.options.filter((o) => o.value)));
    this.product.metadata.options = options;
    this.productService.updateProduct(this.product).subscribe((data) => {
      setTimeout(() => {
        this.ux.toast('Product updated successfuly.', '/admin/list-products');
      }, 500);
    });
  }
  addOption() {
    if (this.product) {
      let name = this.product.metadata.options.length === 0 ? 'Color' : 'Size';

      this.product.metadata.options.push({
        name: name,
        type: name,
        options: [{ key: '', value: '' }],
      });
    }
  }
  addValue(variation: Variation) {
    if (variation.options.filter(x=>x.key && x.value).length === 0 && variation.type === 'Size') {
      variation.options.push({ key: 'S', value: 'S' });
      variation.options.push({ key: 'M', value: 'M' });
      variation.options.push({ key: 'L', value: 'L' });
      variation.options.push({ key: 'XL', value: 'XL' });
      variation.options.push({ key: 'XXL', value: 'XXL' });
      variation.options.push({ key: 'XXXL', value: 'XXXL' });
    }
    variation.options.push({ key: '', value: '' });
  }
}
