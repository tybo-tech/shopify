import { Component, Input } from '@angular/core';
import { IPage } from 'src/utils.models';

@Component({
    selector: 'app-page-sections',
    templateUrl: './page-sections.component.html',
    styleUrls: ['./page-sections.component.scss'],
    standalone: false
})
export class PageSectionsComponent {
@Input() page?: IPage;
}
