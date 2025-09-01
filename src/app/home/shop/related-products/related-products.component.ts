import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Categories, Products } from 'src/schema';
import { CategoryService } from 'src/services/CategoryService';
import { ProductService } from 'src/services/ProductService';

@Component({
    selector: 'app-related-products',
    templateUrl: './related-products.component.html',
    styleUrls: ['./related-products.component.scss'],
    standalone: false
})
export class RelatedProductsComponent implements OnInit {
  categories?: Categories[];
  products?: Products[];
  @Input() collectionId = '';

  constructor(
    private categoryService: CategoryService,
    private productService: ProductService,
  ) {
  
  
  }
  ngOnInit(): void {
    this.productService.filter_by_catergory(this.collectionId).subscribe((data) => {
      this.products = data;
    });
  }
}
