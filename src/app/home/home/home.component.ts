import { Component } from '@angular/core';
import { CartHelper } from 'src/classes/CartHelper';
import { Companies } from 'src/schema';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { UxService } from 'src/services/UxService';
import { COMPANY_ID } from 'src/settings';
import { UxModel } from 'src/utils.models';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
    standalone: false
})
export class HomeComponent {
  ux?: UxModel;
  constructor(private uxService: UxService, private crud: CrudService) {
    uxService.$ux.subscribe((data) => {
      this.ux = data;
    });
    crud.get('companies', COMPANY_ID).subscribe((data: Companies) => {
      if (data && data.id) uxService.updateCompany(data);
      const cartHelper = new CartHelper();
      cartHelper.loadOrder();
      uxService.updateCartHelper(cartHelper);
    });
  }









  footerLinks: { label: string, url: string }[] = [
    { label: 'Home', url: '#' },
    { label: 'About', url: '#' },
    { label: 'Contact', url: '#' }
  ];

  socialIcons: { label: string, icon: string, url: string }[] = [
    { label: 'Facebook', icon: 'path/to/facebook-icon.png', url: '#' },
    { label: 'Twitter', icon: 'path/to/twitter-icon.png', url: '#' },
    { label: 'Instagram', icon: 'path/to/instagram-icon.png', url: '#' }
  ];

  subscribeText: string = 'Subscribe to our newsletter:';
  subscribePlaceholder: string = 'Enter your email';
  companyName: string = 'Your Company Name';
}
