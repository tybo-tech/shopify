import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewEncapsulation,
} from '@angular/core';
import { IListItem } from 'src/utils.models';

@Component({
    selector: 'app-list-view',
    templateUrl: './list-view.component.html',
    styleUrls: ['./list-view.component.scss'],
    encapsulation: ViewEncapsulation.None,
    standalone: false
})
export class ListViewComponent {
  @Input() items: IListItem<any>[] = [];
  @Input() showDelete = true;
  @Input() isSmall = false;
  @Output() deleteEVent = new EventEmitter<IListItem<any>>();
  remove(item: IListItem<any>) {
    this.items = this.items.filter((x) => x.id !== item.id);
  }
}
