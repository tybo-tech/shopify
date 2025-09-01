import { Component } from '@angular/core';
import { HelperClass } from 'src/HelperClass';
import { Categories } from 'src/schema';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { IListItem } from 'src/utils.models';

@Component({
    selector: 'app-categories',
    templateUrl: './categories.component.html',
    styleUrls: ['./categories.component.scss'],
    standalone: false
})
export class CategoriesComponent {
  items?: IListItem<Categories>[];
  headings = {
    singlar: 'category',
    plural: 'categories',
  };
  addLink = `/admin/add-${this.headings.singlar}`;

  constructor(private crudService: CrudService) {
    crudService.list(this.headings.plural,[],0,1).subscribe(
      (data) => {
        if (data && data.length) {
          const keys: IListItem<Categories> = {
            imageUrl: 'image_url',
            title: 'name',
            chips: [],
            description: 'price',
            link: '',
            id: 'id',
          };
          this.items = HelperClass.toListItem(keys, data);
          this.items.forEach((item) => {
            item.description = ``;
            item.chips = [];
            if (item.item?.show_in_nav && Number(item.item.show_in_nav) === 1)
              item.chips.push('✅ NAV');
            if (item.item?.featured && Number(item.item.featured) === 1)
              item.chips.push('✅ Featured');
            item.link = `/admin/update-${this.headings.singlar}/${item.id}`;
          });
        }
      },
      (error) => {
        console.error('Error fetching list:', error);
      }
    );
  }
  deleteEVent(event: IListItem<Categories>) {
    this.crudService.delete(this.headings.plural, Number(event.id));
  }

  get_categories() {
    this.crudService.list(this.headings.plural).subscribe(
      (data) => {
        if (data && data.length) {
          const keys: IListItem<Categories> = {
            imageUrl: 'image_url',
            title: 'name',
            chips: [],
            description: 'price',
            link: '',
            id: 'id',
          };
          this.items = HelperClass.toListItem(keys, data);
          this.items.forEach((item) => {
            item.description = ``;
            item.link = `/admin/update-${this.headings.singlar}/${item.id}`;
          });
        }
      },
      (error) => {
        console.error('Error fetching list:', error);
      }
    );
  }
}
