import { Component, Input } from '@angular/core';
import { Products } from 'src/schema';

@Component({
    selector: 'app-product-card',
    templateUrl: './product-card.component.html',
    styleUrls: ['./product-card.component.scss'],
    standalone: false
})
export class ProductCardComponent {
@Input() product?: Products;
default_image =
'https://eyeintheskysa.co.za/api/api/upload/uploads/1715096243Product3.png';
}
