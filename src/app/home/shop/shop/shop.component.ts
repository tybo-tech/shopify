import { Component, Input, OnInit } from '@angular/core';
import { CardService } from 'src/services/card.service';
import { ProductService } from 'src/services/ProductService';
import { ICardInput, ISection } from 'src/utils.models';

@Component({
    selector: 'app-shop',
    templateUrl: './shop.component.html',
    styleUrls: ['./shop.component.scss'],
    standalone: false
})
export class ShopComponent implements OnInit {
  items?: ICardInput[];
  @Input() dataId?: number;
  @Input() section?: ISection;

  constructor(
    private productService: ProductService,
    private cardService: CardService
  ) {}

  ngOnInit(): void {
    // Only load if dataId is set (including 0)
    if (this.dataId !== undefined && this.dataId !== null) {
      this.productService
        .listProducts({ featured: 0, category_id: this.dataId })
        .subscribe(
          (data) => {
            if (data && data.length) {
              this.items = this.cardService.productToCard(data);
            } else {
              this.items = [];
            }
          },
          (error) => {
            console.error('Error fetching products:', error);
            this.items = [];
            // Optionally, add user-friendly error handling here
          }
        );
    }
  }
}
