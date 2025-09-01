import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IKeyValue } from 'src/utils.models';

@Component({
    selector: 'app-drop-down',
    templateUrl: './drop-down.component.html',
    styleUrls: ['./drop-down.component.scss'],
    standalone: false
})
export class DropDownComponent {
  @Input() selectedValue: string = '';
  @Input() label: string = '';
  @Input() dropStyle: string = 'drop down';
  @Output() selectedValueChange = new EventEmitter<string>();
  @Input() items: IKeyValue[] = [
    { value: 'option1', key: 'Option 1' },
    { value: 'option2', key: 'Option 2' },
    { value: 'option3', key: 'Option 3' },
  ];

  selectItem() {
    this.selectedValueChange.emit(this.selectedValue);
  }
  get isDropDown() {
    return 'drop down' === this.dropStyle;
  }
  get isChip() {
    return 'chips' === this.dropStyle;
  }
}
