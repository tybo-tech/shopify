import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SECTIONS, SectionConfig, SectionInput } from 'src/sections';
import { IKeyValue, IPage, ISection } from 'src/utils.models';

@Component({
    selector: 'app-add-section',
    templateUrl: './add-section.component.html',
    styleUrls: ['./add-section.component.scss'],
    standalone: false
})
export class AddSectionComponent {
  @Input() page?: IPage;
  @Output() sectionAdded = new EventEmitter<ISection>();
  sectionsTypes = SECTIONS;

  addSection(config: SectionConfig) {
    if (!this.page) {
      console.error('Page information is missing.');
      return;
    }

    const pageId = this.page.id || '';
    const { type, isArray, inputs } = config;

    // Use map to create the settings object
    const settings: { [key: string]: IKeyValue } = Object.fromEntries(
      inputs.map((input: SectionInput) => [
        input.name,
        { key: input.name, value: input.defaultValue || '', type: input.type },
      ])
    );

    const section: ISection = {
      pageId,
      type,
      settings,
      isArray,
      inputs: [
        ...inputs.map((x) => {
          return { type: x.type, name: x.name };
        }),
      ],
    };
    console.log(config, section);

    // Emit the added section
    this.sectionAdded.emit(section);
  }
}
