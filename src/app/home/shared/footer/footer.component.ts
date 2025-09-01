import { Component, Input } from '@angular/core';
import { Companies } from 'src/schema';

@Component({
    selector: 'app-footer',
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.scss'],
    standalone: false
})
export class FooterComponent {
  @Input() company?: Companies;
  @Input() footerLinks: { label: string; url: string }[] = [
    { label: 'Home', url: '/' },
    { label: 'About', url: '/home/about-us' },
    { label: 'Our work', url: '/home/our-work' },
    { label: 'Contact', url: '/home/contact-us' },
    { label: 'Products', url: '/home/shop' }
  ];;
  @Input() socialIcons: { label: string; icon: string; url: string }[] = [];
  @Input() subscribeText: string = 'Subscribe to our newsletter:';
  @Input() subscribePlaceholder: string = 'Enter your email';
  currentYear = new Date().getFullYear();
  email = ''
  subscribe(){}
}
