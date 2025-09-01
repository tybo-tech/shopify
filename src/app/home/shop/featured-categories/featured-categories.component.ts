import { Component, Input } from '@angular/core';
import { Categories } from 'src/schema';
import { CategoryService } from 'src/services/CategoryService';
import { ISection } from 'src/utils.models';

@Component({
    selector: 'app-featured-categories',
    templateUrl: './featured-categories.component.html',
    styleUrls: ['./featured-categories.component.scss'],
    standalone: false
})
export class FeaturedCategoriesComponent {
  @Input() section?: ISection;
  categories?: Categories[];

  constructor(private categoryService: CategoryService) {
    categoryService.list();
    categoryService.$catergory.subscribe((data) => {
      this.categories = data.categories?.filter(
        (x) => Number(x.featured) === 1
      );
    });
  }
}
