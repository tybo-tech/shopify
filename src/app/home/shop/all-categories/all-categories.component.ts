import { Component, Input } from '@angular/core';
import { Categories, Companies } from 'src/schema';
import { CardService } from 'src/services/card.service';
import { CategoryService } from 'src/services/CategoryService';
import { ICardInput, ISection } from 'src/utils.models';

@Component({
    selector: 'app-all-categories',
    templateUrl: './all-categories.component.html',
    styleUrls: ['./all-categories.component.scss'],
    standalone: false
})
export class AllCategoriesComponent {
  @Input() section?: ISection;
  categories?: Categories[];
  cardItems: ICardInput[] = [];

  constructor(
    private categoryService: CategoryService,
    private cardService: CardService
  ) {
    categoryService.list();
    categoryService.$catergory.subscribe((data) => {
      this.categories = data.categories;
      this.cardItems = this.cardService.categoryToCard(this.categories || []);
    });
  }
}
