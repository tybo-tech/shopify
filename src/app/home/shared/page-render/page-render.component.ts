import { Component, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Companies } from 'src/schema';
import { IPage } from 'src/utils.models';

@Component({
    selector: 'app-page-render',
    templateUrl: './page-render.component.html',
    styleUrls: ['./page-render.component.scss'],
    standalone: false
})
export class PageRenderComponent {
  @Input() page?: IPage;
  @Input() company?: Companies;
  dataId? : number;
  constructor(private route: ActivatedRoute) {
    route.params.subscribe((data) => {
      this.dataId = Number(data['dataId'] || 0);
    });
  }
}
