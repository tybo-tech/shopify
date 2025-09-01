import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Companies } from 'src/schema';

@Component({
    selector: 'app-popup',
    templateUrl: './popup.component.html',
    styleUrls: ['./popup.component.scss'],
    standalone: false
})
export class PopupComponent implements OnInit{
 
  @Input() company?: Companies; // Input to receive bank details
  @Output() closePopup: EventEmitter<void> = new EventEmitter<void>(); // Output event to close the popup
  ngOnInit(): void {
    
  }
  onOverlayClick(event: MouseEvent): void {
    // Check if the clicked element is the overlay itself
    if ((event.target as HTMLElement).id === 'directTransferOverlay') {
      this.closePopup.emit();
    }
  }

  close(): void {
    this.closePopup.emit();
  }
}
