// src/app/login.service.ts
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { Categories, Companies } from 'src/schema';
import { ICategoryHelper, IInclude } from 'src/utils.models';
import { CrudService } from './CrudService.ts/CrudService';
@Injectable({
  providedIn: 'root',
})
export class CategoryService {
   includes: IInclude[] = [
    {
      tableName: 'categories',
      columnName: 'parent_id',
    },
  ];
  table = 'categories';
  private catergorySub = new BehaviorSubject<ICategoryHelper>({});
  $catergory = this.catergorySub.asObservable();
  constructor(private crudService: CrudService) {}

  list() {
    this.crudService.list(this.table).subscribe((data: Categories[]) => {
      if (data && data.length) {
        this.updateList(data);
      }
    });
  }
  get_with_children(slug: string | number) {

    this.crudService.get(this.table, slug).subscribe((data: Categories[]) => {
      if (data && data.length) {
        this.updateList(data);
      }
    });
  }
  list_with_children() {

    this.crudService.list(this.table,this.includes,0,0).subscribe((data: Categories[]) => {
      if (data && data.length) {
        this.updateList(data);
      }
    });
  }
  updateList(categories: Categories[]) {
    this.updateState({ ...this.state, categories: categories });
  }

  updateState(state: ICategoryHelper) {
    this.catergorySub.next(state);
  }
  get state() {
    return this.catergorySub.value;
  }
}
