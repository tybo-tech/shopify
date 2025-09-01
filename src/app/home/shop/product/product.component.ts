import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { HelperClass } from 'src/HelperClass';
import { CartHelper } from 'src/classes/CartHelper';
import { Companies, Products, Variation, initProducts } from 'src/schema';
import { ProductService } from 'src/services/ProductService';
import { UxService } from 'src/services/UxService';
import { ICartOptions, IGellery, IKeyValue, IListItem } from 'src/utils.models';

@Component({
    selector: 'app-product',
    templateUrl: './product.component.html',
    styleUrls: ['./product.component.scss'],
    standalone: false
})
export class ProductComponent {
  product: Products = initProducts;
  items?: IListItem<Products>[];
  company?: Companies;
  logoSize = 'small';
  logoPosition = 'center';
  id: any;
  showCart = false;
  logo = '';
  collectionId = 'dsc';
  cartOptions: ICartOptions = { quantity: 1, options: [] };
  logoOption: Variation | undefined;
  constructor(
    private productService: ProductService,
    private ux: UxService,
    private route: ActivatedRoute,
    private title: Title
  ) {
    this.route.params.subscribe((params) => {
      ux.$ux.subscribe((data) => {
        this.company = data.company;
      });
      this.id = params['id'] || 'home';
      this.id && this.get(this.id);
    });
  }
  get(id: number) {
    this.productService.getProduct(id).subscribe(
      (data) => {
        if (data && data.name) {
          this.product = data;
          this.title.setTitle(this.product.name);
          this.logoOption = this.product.metadata.options.find(
            (x) => x.type === 'Logo'
          );
          this.validateProduct();
        }
      },
      (error) => {
        console.error('Error fetching products:', error);
        // Handle error, show user-friendly message, etc.
      }
    );
  }
  validateProduct() {
    if (this.product && !this.product.metadata) {
      this.product.metadata = { options: [], weight: 0, type: 'simpe' };
    }

    if (this.product) {
      if (this.product.metadata.type === 'Customizable product') {
        this.product.metadata.options.forEach((x) => {
          if (x.type === 'Logo' && this.company) {
            x.options =
              this.company.metadata.logos?.map((x) =>
                this.gallerToIKeyValue(x)
              ) || [];
          }
        });
      }

      if (this.product.metadata.options.length) {
        this.product.metadata.options.forEach((x) => {
          if (x.options.length) x.value = x.options[0].value;
          this.checkImage(x);
        });
      }
    }
    this.product.metadata.options = this.product.metadata.options.filter(
      (x) => x.options.length
    );
  }
  gallerToIKeyValue(x: IGellery, type = 'image'): IKeyValue {
    return { key: '', value: x.url, type: type };
  }

  // Check if product is in stock
  get isInStock(): boolean {
    return this.product && this.product.quantity > 0;
  }

  // Check if product is low stock (5 or fewer items)
  get isLowStock(): boolean {
    return this.product && this.product.quantity > 0 && this.product.quantity <= 5;
  }

  // Get stock status text
  get stockStatusText(): string {
    if (!this.isInStock) {
      return 'Out of Stock';
    }
    if (this.isLowStock) {
      return `Only ${this.product.quantity} left in stock`;
    }
    return 'In Stock';
  }

  // Get add to cart button text
  get addToCartButtonText(): string {
    return this.isInStock ? 'Add to Cart' : 'Out of Stock';
  }

  // Get buy now button text
  get buyNowButtonText(): string {
    return this.isInStock ? 'Buy it now' : 'Notify When Available';
  }

  addToCart() {
    if (!this.isInStock) {
      this.ux.toast('This product is currently out of stock');
      return;
    }

    // Check if requested quantity exceeds available stock
    if (this.cartOptions.quantity > this.product.quantity) {
      this.ux.toast(`Only ${this.product.quantity} items available in stock`);
      this.cartOptions.quantity = this.product.quantity;
      return;
    }

    if (!this.validate() || !this.company) return;

    const cart = this.ux.state.cartHelper || new CartHelper();
    cart.addToCart(this.cartOptions, this.product, this.company);
    this.showCart = true;
  }

  buyNow() {
    if (!this.isInStock) {
      this.notifyWhenAvailable();
      return;
    }

    this.addToCart();
    // Additional buy now logic can be added here
    // For example, redirect to checkout
  }

  notifyWhenAvailable() {
    // This could open a modal to collect email for notifications
    // For now, just show a toast message
    this.ux.toast('We\'ll notify you when this product is back in stock!');
    // You could implement actual notification signup logic here
  }

  onQuantityChange(newQuantity: number) {
    if (newQuantity > this.product.quantity) {
      this.ux.toast(`Only ${this.product.quantity} items available in stock`);
      this.cartOptions.quantity = this.product.quantity;
    } else {
      this.cartOptions.quantity = newQuantity;
    }
  }
  validate() {
    let valid = true;
    this.product.metadata.options.forEach((o) => {
      if (!o.value) {
        valid = false;
        o.error = 'Please select';
      }
    });
    return valid;
  }
  checkImage(variation: Variation) {
    if (variation.type === 'Color') {
      const item = variation.options.find((x) => x.value === variation.value);
      if (item?.imageUrl) this.product.image_url = item.imageUrl;
    }
    if (variation.type === 'Logo size')
      this.logoSize = variation.value || 'small';
    if (variation.type === 'Logo' && variation.value)
      this.logo = variation.value;
    if (variation.type === 'Logo position' && variation.value)
      this.logoPosition = variation.value;
  }
}
