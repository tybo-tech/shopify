import { Component, Input } from '@angular/core';
import { IMAGE_PLACEHOLDER } from 'src/settings';
import { IGellery, ISection } from 'src/utils.models';

@Component({
    selector: 'app-gallery',
    templateUrl: './gallery.component.html',
    styleUrls: ['./gallery.component.scss'],
    standalone: false
})
export class GalleryComponent {
  @Input() section?: ISection;
  @Input() heading?: string;
  @Input() gellery: IGellery[] = [
    { alt: '', url: IMAGE_PLACEHOLDER },
    { alt: '', url: IMAGE_PLACEHOLDER },
    { alt: '', url: IMAGE_PLACEHOLDER },
    { alt: '', url: IMAGE_PLACEHOLDER },
  ];
}
