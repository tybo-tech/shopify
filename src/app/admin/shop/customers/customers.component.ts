import { Component } from '@angular/core';
import { HelperClass } from 'src/HelperClass';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { IListItem } from 'src/utils.models';

@Component({
    selector: 'app-customers',
    templateUrl: './customers.component.html',
    styleUrls: ['./customers.component.scss'],
    standalone: false
})
export class CustomersComponent {
  items?: IListItem<any>[];
  headings = {
    singlar: 'customer',
    plural: 'customers',
  };
  addLink = `/admin/add-${this.headings.singlar}`
  constructor(private crudService: CrudService) {
    crudService.list(this.headings.plural).subscribe(
      (data) => {
        if (data && data.length) {
          const keys: IListItem<any> = {
            imageUrl: 'image_url',
            title: 'name',chips:[],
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
  deleteEVent(event: IListItem<any>) {
    this.crudService.delete(this.headings.plural, Number(event.id));
  }
}
