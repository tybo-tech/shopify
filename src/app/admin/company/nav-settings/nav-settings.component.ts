import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Companies } from 'src/schema';

@Component({
    selector: 'app-nav-settings',
    templateUrl: './nav-settings.component.html',
    styleUrls: ['./nav-settings.component.scss'],
    standalone: false
})
export class NavSettingsComponent {
  @Input() company?: Companies;
  @Output() onSave = new EventEmitter<Companies>();
  showOverlay = false;
}
