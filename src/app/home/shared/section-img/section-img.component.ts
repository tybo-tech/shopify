import { Component, Input } from '@angular/core';
import { ISectionSettings } from 'src/utils.models';

@Component({
    selector: 'app-section-img',
    templateUrl: './section-img.component.html',
    styleUrls: ['./section-img.component.scss'],
    standalone: false
})
export class SectionImgComponent {
  @Input() settings?: ISectionSettings;

}
