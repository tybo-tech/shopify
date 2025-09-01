import { Component, Input } from '@angular/core';
import { SectionInput } from 'src/sections';
import { IGellery, ISection } from 'src/utils.models';

@Component({
    selector: 'app-image-link-manager',
    templateUrl: './image-link-manager.component.html',
    styleUrls: ['./image-link-manager.component.scss'],
    standalone: false
})
export class ImageLinkManagerComponent {
  @Input() inputConfig?: SectionInput;
  @Input() section?: ISection;
  get has_value() {
    return (
      this.section &&
      this.section.settings &&
      this.section.settings &&
      this.section.settings['image-links'] &&
      this.section.settings['image-links']['value']
    );
  }

  get value() {
    return this.has_value ? this.section?.settings['image-links']['value'] : [];
  }

  get slider(): IGellery[] {
    return this.value?.slider || [];
  }
  get slider2(): IGellery[] {
    return this.value?.slider2 || [];
  }
}
