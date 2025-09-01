import { Component } from '@angular/core';
import { Brands, initBrands, initCategories } from 'src/schema';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { UxService } from 'src/services/UxService';
import { BOOLARRAY } from 'src/settings';
import { createSlug } from 'src/utils.models';

@Component({
    selector: 'app-add-brand',
    templateUrl: './add-brand.component.html',
    styleUrls: ['./add-brand.component.scss'],
    standalone: false
})
export class AddBrandComponent {
  BOOLARRAY = BOOLARRAY;
  headings = {
    singlar: 'brand',
    plural: 'brands',
  };
  category: Brands = initBrands;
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
              '/admin/brands'
            );
          }, 500);
        });
  }
}
