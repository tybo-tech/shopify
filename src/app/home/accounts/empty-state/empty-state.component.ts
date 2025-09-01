import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-empty-state',
    templateUrl: './empty-state.component.html',
    styleUrls: ['./empty-state.component.scss'],
    standalone: false
})
export class EmptyStateComponent {
  @Input() emptyStateButtonTitle = 'No items found';
  @Input() emptyStateUrl = '/';
  @Input() emptyStateButtonText = 'Add new item';
  @Input() emptyStateButtonBody =
    'There are no items to display. Click the button below to add a new item.';

       /**
        
      Example usage:

      emptyStateUrl = '/home/categories';
      emptyStateButtonText = 'Start shopping';
      emptyStateButtonTitle = 'No orders found';
      emptyStateButtonBody ='You have not placed any orders yet.';

      <app-empty-state 
      [emptyStateButtonBody]="emptyStateButtonBody"
      [emptyStateButtonText]="emptyStateButtonText"
      [emptyStateButtonTitle]="emptyStateButtonTitle"
      [emptyStateUrl]="emptyStateUrl"
      
      /> 
     
     */
}
