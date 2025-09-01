import { Component, Input } from '@angular/core';
import { ISectionSettings } from 'src/utils.models';

@Component({
    selector: 'app-section-p',
    templateUrl: './section-p.component.html',
    styleUrls: ['./section-p.component.scss'],
    standalone: false
})
export class SectionPComponent {
  @Input() settings?: ISectionSettings;
  @Input() textAlign = 'center';
  @Input() margin = ' 0 auto';
}
