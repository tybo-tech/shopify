import { Component, Input } from '@angular/core';
import { ICardInput } from 'src/utils.models';

@Component({
    selector: 'app-card',
    templateUrl: './card.component.html',
    styleUrls: ['./card.component.scss'],
    standalone: false
})
export class CardComponent {
  @Input() cardData: ICardInput = {
    id: 0,
    description: 'description',
    image: 'https://store.tybo.co.za/files/Slide___secondary.webp',
    title: 'title',
    imageHeight: '10rem',
    quantity: 10,
    stockStatus: 'in-stock',
    stockText: 'In Stock'
  };
}
