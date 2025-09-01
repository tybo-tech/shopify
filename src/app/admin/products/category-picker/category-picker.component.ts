import { Component, Input } from '@angular/core';
import { Categories, Products } from 'src/schema';
import { CategoryService } from 'src/services/CategoryService';

@Component({
    selector: 'app-category-picker',
    templateUrl: './category-picker.component.html',
    styleUrls: ['./category-picker.component.scss'],
    standalone: false
})
export class CategoryPickerComponent {
  @Input() product?: Products;

  categories?: Categories[];

  constructor(private categoryService: CategoryService) {
    categoryService.list_with_children();
    categoryService.$catergory.subscribe((data) => {
      this.categories = data.categories;
    });
  }
  onCategoryChange(item: Categories) {
    if (!this.product) return;
    const check = this.product.metadata.categories?.find(
      (x) => x.id === item.id
    );
    if (check) return;
    if (!this.product.metadata.categories)
      this.product.metadata.categories = [];
    this.product.metadata.categories.push({
      id: item.id,
      name: item.name,
      slug: item.slug,
    });
  }

  is_selected(item: Categories) {
    return this.product?.metadata.categories?.find((x) => x.id === item.id);
  }
}
