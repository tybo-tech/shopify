import { Component, Input } from '@angular/core';
import { ISectionSettings } from 'src/utils.models';

@Component({
    selector: 'app-section-h2',
    templateUrl: './section-h2.component.html',
    styleUrls: ['./section-h2.component.scss'],
    standalone: false
})
export class SectionH2Component {
  @Input() settings?: ISectionSettings;

}
