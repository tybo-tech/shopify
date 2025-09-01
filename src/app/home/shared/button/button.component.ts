import { Component, Input } from '@angular/core';
import { ISection, ISectionSettings } from 'src/utils.models';

@Component({
    selector: 'app-button',
    templateUrl: './button.component.html',
    styleUrls: ['./button.component.scss'],
    standalone: false
})
export class ButtonComponent {
  @Input() settings?: ISectionSettings;

}
