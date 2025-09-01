import { Component, Input } from '@angular/core';
import { CartHelper } from 'src/classes/CartHelper';
import { Categories, Companies } from 'src/schema';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { IInclude } from 'src/utils.models';

@Component({
    selector: 'app-shop-nav',
    templateUrl: './shop-nav.component.html',
    styleUrls: ['./shop-nav.component.scss'],
    standalone: false
})
export class ShopNavComponent {
  showCart = false;
  showOverlay = false;
  @Input() company?: Companies;
  @Input() cartHelper?: CartHelper;
  categories: Categories[] = [];
  headings = {
    singlar: 'category',
    plural: 'categories',
  };
  constructor(private crudService: CrudService) {
    this.get_categories();
  }
  get_categories() {
    const includes: IInclude[] = [
      { tableName: 'categories', columnName: 'parent_id' },
    ];
    this.crudService.list(this.headings.plural, includes, 1).subscribe(
      (data) => {
        if (data && data.length) {
          this.categories = data;
        }
      },
      (error) => {
        console.error('Error fetching list:', error);
      }
    );
  }
  _on_click($event: any) {
    if ($event.target.id === 'overlay') {
      this.showOverlay = false;
    }
  }
}
