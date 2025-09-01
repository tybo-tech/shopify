import { Component } from '@angular/core';
import { Categories, initCategories } from 'src/schema';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { UxService } from 'src/services/UxService';
import { BOOLARRAY } from 'src/settings';
import { createSlug } from 'src/utils.models';

@Component({
    selector: 'app-add-category',
    templateUrl: './add-category.component.html',
    styleUrls: ['./add-category.component.scss'],
    standalone: false
})
export class AddCategoryComponent {
  BOOLARRAY = BOOLARRAY;
  headings = {
    singlar: 'category',
    plural: 'categories',
  };
  category: Categories = initCategories;
  constructor(private productService: CrudService, private ux: UxService) {}
  save() {
    if (!this.category) return;
    this.category.slug = createSlug(this.category.name);
    this.ux.load();
    this.category &&
      this.productService
        .add(this.headings.plural, this.category)
        .subscribe((data) => {
          setTimeout(() => {
            this.ux.toast(
              `${this.headings.plural} added successfuly.`,
              '/admin/categories'
            );
          }, 500);
        });
  }
}
