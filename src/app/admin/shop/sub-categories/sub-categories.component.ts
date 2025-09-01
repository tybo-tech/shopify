import { Component, Input, OnInit } from '@angular/core';
import { HelperClass } from 'src/HelperClass';
import { Categories, initCategories } from 'src/schema';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { UxService } from 'src/services/UxService';
import { IListItem, createSlug } from 'src/utils.models';

@Component({
    selector: 'app-sub-categories',
    templateUrl: './sub-categories.component.html',
    styleUrls: ['./sub-categories.component.scss'],
    standalone: false
})
export class SubCategoriesComponent implements OnInit {
  @Input() category?: Categories;
  @Input() showDelete = true;
  @Input() isSmall = true;
  @Input() showOverlay = true;
  items?: IListItem<Categories>[];
  headings = {
    singlar: 'category',
    plural: 'categories',
  };
  newCategory?: Categories
  constructor(private crudService: CrudService, private ux: UxService) {}

  ngOnInit(): void {
    if (
      this.category &&
      this.category.categories &&
      this.category.categories.length
    ) {
      const keys: IListItem<Categories> = {
        imageUrl: 'image_url',
        title: 'name',
        chips: [],
        description: 'price',
        link: '',
        id: 'id',
      };
      this.items = HelperClass.toListItem(keys, this.category.categories);
      this.items.forEach((item) => {
        item.description = ``;
        item.link = `/admin/update-${this.headings.singlar}/${item.id}`;      });
    }
  }
  startAdding(){
    this.showOverlay = true;
    this.newCategory = {...initCategories, parent_id: this.category?.id || 0};
  }
  save() {
    if (!this.newCategory) return;
    this.newCategory.slug = createSlug(this.newCategory.name);
    this.ux.load();
    this.newCategory &&
      this.crudService
        .add(this.headings.plural, this.newCategory)
        .subscribe((data) => {
          setTimeout(() => {
            this.ux.toast(
              `${this.headings.plural} added successfuly.`
            );
            this.showOverlay = false;
            location.reload();
          }, 500);
        });
  }
  deleteEVent(event: IListItem<Categories>) {
    this.crudService.delete(this.headings.plural, Number(event.id));
  }
}
