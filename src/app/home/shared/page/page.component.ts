import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Companies } from 'src/schema';
import { UxService } from 'src/services/UxService';
import { IPage } from 'src/utils.models';

@Component({
    selector: 'app-page',
    templateUrl: './page.component.html',
    styleUrls: ['./page.component.scss'],
    standalone: false
})
export class PageComponent {
  pageId = '';
  page?: IPage;
  company?: Companies;
  constructor(private route: ActivatedRoute, uxService: UxService) {
    route.params.subscribe(data=>{
      this.pageId = data['pageId'];
      uxService.$ux.subscribe(data=>{
        this.company = data.company;
        if(this.company){
          this.page = this.company.metadata.pages?.find(
            (x) => x.id === this.pageId
          );
        }
      })
    })
  }
}
