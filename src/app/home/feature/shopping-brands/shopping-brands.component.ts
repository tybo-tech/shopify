import { Component, Input } from '@angular/core';
import { HelperClass } from 'src/HelperClass';
import { Brands } from 'src/schema';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { IListItem, ISection } from 'src/utils.models';

@Component({
    selector: 'app-shopping-brands',
    templateUrl: './shopping-brands.component.html',
    styleUrls: ['./shopping-brands.component.scss'],
    standalone: false
})
export class ShoppingBrandsComponent {
  @Input() section?: ISection;
  brands?: Brands[];
  headings = {
    singlar: 'brand',
    plural: 'brands',
  };
  constructor(private crudService: CrudService) {
    crudService.list(this.headings.plural).subscribe(
      (data) => {
        if (data && data.length) {
    this.brands = data;
        }
      },
      (error) => {
        console.error('Error fetching list:', error);
      }
    );
  }
}
