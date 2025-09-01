import { Component } from '@angular/core';
import { Companies } from 'src/schema';
import { UxService } from 'src/services/UxService';
import { IPage } from 'src/utils.models';

@Component({
    selector: 'app-index',
    templateUrl: './index.component.html',
    styleUrls: ['./index.component.scss'],
    standalone: false
})
export class IndexComponent {
  company?: Companies;
  homePage?: IPage;
  constructor(private uxService: UxService) {
    uxService.$ux.subscribe((data) => {
      this.company = data.company;
      if (this.company) {
        this.homePage = this.company.metadata.pages?.find(
          (x) => x.id === 'home' || x.link === '/'
        );
      }
    });
  }
}
