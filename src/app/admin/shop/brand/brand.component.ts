import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Brands, Categories } from 'src/schema';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { UxService } from 'src/services/UxService';
import { BOOLARRAY } from 'src/settings';
import { IInclude, createSlug } from 'src/utils.models';

@Component({
    selector: 'app-brand',
    templateUrl: './brand.component.html',
    styleUrls: ['./brand.component.scss'],
    standalone: false
})
export class BrandComponent {
  id = 0;
  BOOLARRAY = BOOLARRAY;
  headings = {
    singlar: 'brand',
    plural: 'brands',
  };
  item?: Brands;
  constructor(
    private crudService: CrudService,
    private ux: UxService,
    private route: ActivatedRoute
  ) {
    this.route.params.subscribe((params) => {
      this.id = Number(params['id']);
      const includes: IInclude[] = [];
      crudService
        .get(this.headings.plural, this.id, includes)
        .subscribe((data) => {
          this.item = data;
        });
    });
  }
  save() {
    if (!this.item) return;
    this.item.slug = createSlug(this.item.name);
    this.item.slug += `-${this.item.id}`;
    this.ux.load();
    const copy: Brands = { ...this.item };

    this.item &&
      this.crudService
        .update(this.headings.plural, this.id, copy)
        .subscribe((data) => {
          setTimeout(() => {
            this.ux.toast(
              `${this.headings.plural} updated successfuly.`,
              '/admin/brands'
            );
          }, 500);
        });
  }
}
