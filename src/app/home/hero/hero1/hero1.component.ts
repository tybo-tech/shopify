import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-hero1',
    templateUrl: './hero1.component.html',
    styleUrls: ['./hero1.component.scss'],
    standalone: false
})
export class Hero1Component {
@Input() hero = {
  image1 : 'https://store.tybo.co.za/files/Slide___secondary.webp'
}
}
