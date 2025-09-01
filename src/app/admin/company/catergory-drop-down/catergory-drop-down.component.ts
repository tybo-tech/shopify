import { Component, Input } from '@angular/core';
import { Categories } from 'src/schema';
import { SectionInput } from 'src/sections';
import { CategoryService } from 'src/services/CategoryService';
import { ISection } from 'src/utils.models';

@Component({
    selector: 'app-catergory-drop-down',
    templateUrl: './catergory-drop-down.component.html',
    styleUrls: ['./catergory-drop-down.component.scss'],
    standalone: false
})
export class CatergoryDropDownComponent {
  @Input() inputConfig?: SectionInput;
  @Input() section?: ISection;
  categories: Categories[] | undefined;
  binding: any;
  constructor(private cat: CategoryService) {
    cat.list_with_children();
    cat.$catergory.subscribe((data) => {
      this.categories = data.categories;
    });
  }
}
