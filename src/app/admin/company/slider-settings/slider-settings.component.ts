import { Component, Input, OnInit } from '@angular/core';
import { SectionInput } from 'src/sections';
import { ISection, ISlide } from 'src/utils.models';

@Component({
    selector: 'app-slider-settings',
    templateUrl: './slider-settings.component.html',
    styleUrls: ['./slider-settings.component.scss'],
    standalone: false
})
export class SliderSettingsComponent implements OnInit {
  @Input() inputConfig?: SectionInput;
  @Input() section?: ISection;
  slides?: ISlide[];

  ngOnInit(): void {
    if (this.section && this.inputConfig) {
      this.slides = this.section?.settings[this.inputConfig.name]?.value;
    }
  }

  addSlide(): void {
    if (this.slides) {
      const newSlide: ISlide = {
        text: 'New Slide',
        image: '', // Provide a default image URL or leave it empty
        subText: '',
        link: '',
        label: '',
      };
      this.slides.push(newSlide);
    }
  }
}
