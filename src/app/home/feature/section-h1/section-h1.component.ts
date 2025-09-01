import { Component, Input } from '@angular/core';
import { ISectionSettings } from 'src/utils.models';

@Component({
    selector: 'app-section-h1',
    templateUrl: './section-h1.component.html',
    styleUrls: ['./section-h1.component.scss'],
    standalone: false
})
export class SectionH1Component {
  @Input() settings?: ISectionSettings;
}
