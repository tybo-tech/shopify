import { Component, Input, OnInit } from '@angular/core';
import { SECTIONS, SectionConfig } from 'src/sections';
import { ISection } from 'src/utils.models';
@Component({
    selector: 'app-feature-intro1',
    templateUrl: './feature-intro1.component.html',
    styleUrls: ['./feature-intro1.component.scss'],
    standalone: false
})
export class FeatureIntro1Component implements OnInit {
  @Input() section?: ISection;
  ngOnInit(): void {}
}
