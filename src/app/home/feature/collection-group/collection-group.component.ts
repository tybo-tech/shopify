import { Component, Input, OnInit } from '@angular/core';
import { Categories } from 'src/schema';
import { ProductService } from 'src/services/ProductService';
import { ISection } from 'src/utils.models';

@Component({
    selector: 'app-collection-group',
    templateUrl: './collection-group.component.html',
    styleUrls: ['./collection-group.component.scss'],
    standalone: false
})
export class CollectionGroupComponent implements OnInit {
  @Input() section?: ISection;
  collectionId = '';
  catergory?: Categories;
  constructor(private pr: ProductService) {}
  ngOnInit(): void {
    //section.settings['Select Category'].value
    if (this.section && this.section.settings['Select Category']) {
      this.collectionId = this.section.settings['Select Category'].value;
      this.pr.get_catergory_with_products(this.collectionId).subscribe((data) => {
      if(data && data.products){
        this.catergory = data;
      }
      });
    }
  }
}
