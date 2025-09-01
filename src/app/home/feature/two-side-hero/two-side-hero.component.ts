import { Component, Input } from '@angular/core';
import { ISection } from 'src/utils.models';

@Component({
    selector: 'app-two-side-hero',
    templateUrl: './two-side-hero.component.html',
    styleUrls: ['./two-side-hero.component.scss'],
    standalone: false
})
export class TwoSideHeroComponent {
  @Input() section?: ISection;
  ngOnInit(): void {}
}
