import { Component, Input } from '@angular/core';
import { LoginService } from 'src/services/accounts/LoginService ';
import { INav, toggleNav } from 'src/utils.models';

@Component({
    selector: 'app-nav-item',
    templateUrl: './nav-item.component.html',
    styleUrls: ['./nav-item.component.scss'],
    standalone: false
})
export class NavItemComponent {
  @Input() item?: INav;
  constructor(private l : LoginService){}
  toggle() {
    toggleNav();
  }
  logout(){
    this.l.logout();
    location.href = '/login';
  }
}
