import { Component, Input, OnInit } from '@angular/core';
import { CartHelper } from 'src/classes/CartHelper';
import { Companies } from 'src/schema';
import { INav, toggleNav } from 'src/utils.models';

@Component({
    selector: 'app-nav',
    templateUrl: './nav.component.html',
    styleUrls: ['./nav.component.scss'],
    standalone: false
})
export class NavComponent implements OnInit {
  showCart = false;
  @Input() company?: Companies;
  @Input() cartHelper?: CartHelper;
  items?: INav[];
  logout: INav = {
    name: 'Logout',
    link: '',
    roles: ['admin'],
    icon: 'bi bi-box-arrow-in-left',
  };
  toggle() {
    toggleNav();
  }
  ngOnInit(): void {
    if (this.company) {
      this.items = this.company.metadata.pages
        ?.filter((n) => n.showOnNav === 'Yes')
        .map((x) => {
          const item: INav = {
            name: x.name,
            link: x.link,
            roles: ['admin'],
            icon: 'bi bi-box-arrow-in-left',
          };
          return item;
        });
    }
    // this.cartHelper?.loadOrder();
  }


  get logoSizeMobile() {
    return this.company?.metadata.logoSizeMobile || '2.7rem';
  }

  get logoSizePc() {
    return this.company?.metadata.logoSizePc || '3.7rem';
  }
}
