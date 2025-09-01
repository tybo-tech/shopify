import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Categories, Products } from 'src/schema';
import { CategoryService } from 'src/services/CategoryService';
import { ProductService } from 'src/services/ProductService';

@Component({
    selector: 'app-collections',
    templateUrl: './collections.component.html',
    styleUrls: ['./collections.component.scss'],
    standalone: false
})
export class CollectionsComponent {
  categories?: Categories[];
  products?: Products[];
  collectionId = '';
  sub_collectionId = '';
  default_image =
    'https://eyeintheskysa.co.za/api/api/upload/uploads/1715096243Product3.png';
  constructor(
    private categoryService: CategoryService,
    private productService: ProductService,
    private route: ActivatedRoute
  ) {
    route.params.subscribe((data) => {
      this.collectionId = data['id'];
      this.sub_collectionId = data['id2'];
      console.log(this.collectionId);
      console.log(this.sub_collectionId);

      // categoryService.list();
      // categoryService.$catergory.subscribe((data) => {
      //   this.categories = data.categories;
      // });
    });
    productService.filter_by_catergory(this.collectionId).subscribe((data) => {
      this.products = data;
    });
  }
}
