import { Component, Input } from '@angular/core';
import { HelperClass } from 'src/HelperClass';
import { ProductService } from 'src/services/ProductService';
import { CardService } from 'src/services/card.service';
import { ICardInput, ISection } from 'src/utils.models';

@Component({
    selector: 'app-featured-products',
    templateUrl: './featured-products.component.html',
    styleUrls: ['./featured-products.component.scss'],
    standalone: false
})
export class FeaturedProductsComponent {
  items?: ICardInput[];
  @Input() section?: ISection
  constructor(
    private productService: ProductService,
    private cardService: CardService
  ) {
    productService.listProducts({ featured: 1,category_id:0 }).subscribe(
      (data) => {
        if (data && data.length) {
          this.items = this.cardService.productToCard(data);
        }
      },
      (error) => {
        console.error('Error fetching products:', error);
        // Handle error, show user-friendly message, etc.
      }
    );
  }
}
