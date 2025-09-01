import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ISection } from 'src/utils.models';

@Component({
    selector: 'app-section-settings',
    templateUrl: './section-settings.component.html',
    styleUrls: ['./section-settings.component.scss'],
    standalone: false
})
export class SectionSettingsComponent implements OnInit {
  @Input() section?: ISection;
  @Output() sectionUpdated = new EventEmitter<ISection>();
  @Output() onClose = new EventEmitter();

  ngOnInit(): void {}

  save() {
    // Additional logic to handle form submission (e.g., API request to update section settings)
    
    // Emit the updated section settings
    this.sectionUpdated.emit(this.section);
  }
}
