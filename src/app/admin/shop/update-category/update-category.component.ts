import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Categories, initCategories, Products } from 'src/schema';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { UxService } from 'src/services/UxService';
import { BOOLARRAY } from 'src/settings';
import { IInclude, createSlug } from 'src/utils.models';

@Component({
    selector: 'app-update-category',
    templateUrl: './update-category.component.html',
    styleUrls: ['./update-category.component.scss'],
    standalone: false
})
export class UpdateCategoryComponent {
  id = 0;
  BOOLARRAY = BOOLARRAY;
  headings = {
    singlar: 'category',
    plural: 'categories',
  };
  category?: Categories;
  products: Products[] = [];
  constructor(
    private crudService: CrudService<Categories>,
    private ux: UxService,
    private route: ActivatedRoute
  ) {
    this.route.params.subscribe((params) => {
      this.id = Number(params['id']);
      const includes: IInclude[] = [
        { tableName: 'products', columnName: 'category_id' },
        { tableName: 'categories', columnName: 'parent_id' },
      ];
      crudService
        .get(this.headings.plural, this.id, includes)
        .subscribe((data) => {
          this.category = data;
          this.products = data.products || [];
        });
    });
  }
  save() {
    if (!this.category) return;
    this.category.slug = createSlug(this.category.name);
    this.category.slug += `-${this.category.id}`;
    this.ux.load();
    const copy: Categories = { ...this.category, products: [] };
    delete copy.products;
    delete copy.categories;
    this.category &&
      this.crudService
        .update(this.headings.plural, this.id, copy)
        .subscribe((data) => {
          setTimeout(() => {
            this.ux.toast(
              `${this.headings.plural} updated successfuly.`,
              '/admin/categories'
            );
          }, 500);
        });
  }
}
