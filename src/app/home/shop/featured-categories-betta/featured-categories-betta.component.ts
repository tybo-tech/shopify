import { Component, Input, OnInit } from '@angular/core';
import { Categories } from 'src/schema';
import { CardService } from 'src/services/card.service';
import { CategoryService } from 'src/services/CategoryService';
import { ISection, ICardInput } from 'src/utils.models';

@Component({
    selector: 'app-featured-categories-betta',
    templateUrl: './featured-categories-betta.component.html',
    styleUrls: ['./featured-categories-betta.component.scss'],
    standalone: false
})
export class FeaturedCategoriesBettaComponent implements OnInit {
  @Input() section?: ISection;
  items?: ICardInput[];

  constructor(
    private categoryService: CategoryService,
    private cardService: CardService
  ) {}

  ngOnInit(): void {
    this.categoryService.list();
    this.categoryService.$catergory.subscribe((data) => {
      const featured = data.categories?.filter((x) => Number(x.featured) === 1) || [];
      this.items = this.cardService.categoryToCard(featured);
    });
  }
}
