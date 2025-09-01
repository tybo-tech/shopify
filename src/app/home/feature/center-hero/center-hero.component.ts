import { Component, Input } from '@angular/core';
import { ISection } from 'src/utils.models';

@Component({
    selector: 'app-center-hero',
    templateUrl: './center-hero.component.html',
    styleUrls: ['./center-hero.component.scss'],
    standalone: false
})
export class CenterHeroComponent {
  @Input() section?: ISection;

}
