import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-logo',
    templateUrl: './logo.component.html',
    styleUrls: ['./logo.component.scss'],
    standalone: false
})
export class LogoComponent {
  @Input() logoHeight = '3rem'
  @Input() phoneHeight = '3rem'
  @Input() route = ''
  @Input() isLink = true
  @Input() url = 'https://store.tybo.co.za/files/sethele-logo.webp'

}
