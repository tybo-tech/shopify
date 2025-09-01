import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Companies } from 'src/schema';
import { SECTIONS } from 'src/sections';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { UxService } from 'src/services/UxService';
import { COMPANY_ID } from 'src/settings';
import { ISection, IPage, createSlug } from 'src/utils.models';

@Component({
    selector: 'app-page-settings',
    templateUrl: './page-settings.component.html',
    styleUrls: ['./page-settings.component.scss'],
    standalone: false
})
export class PageSettingsComponent implements OnInit {
  pageId = '';
  company?: Companies;
  page?: IPage;
  showAddSection = false;
  sectionsTypes = SECTIONS;
  constructor(
    private crudService: CrudService,
    private uxService: UxService,
    private route: ActivatedRoute
  ) {
    this.route.params.subscribe((params) => {
      this.pageId = params['pageId'];
      this.getCompany();
    });
  }

  ngOnInit(): void {}
  save() {
    this.company &&
      this.crudService
        .update('companies', COMPANY_ID, this.company)
        .subscribe((data) => {
          this.company = data;
          this.uxService.toast('Changes saved successfully');
        });
  }

  getSlug(page: IPage) {
    page.id = createSlug(page.name);
    console.log(this.company?.metadata.pages);
  }
  getCompany() {
    this.crudService.get('companies', COMPANY_ID).subscribe((data) => {
      this.company = data;
      if (this.company) {
        this.page = this.company.metadata.pages?.find(
          (x) => x.id === this.pageId
        );
      }
    });
  }
  addSection() {
    this.showAddSection = true;
  }
  handleSectionAdded(section: ISection) {
    if (this.page) {
      const pageId = this.page.id;
      this.page.sections.push(section);
      this.showAddSection = false;
    }
  }
  move(direction: 'down' | 'up', index: number) {
    if (this.page && this.page.sections) {
      const newIndex = direction === 'up' ? index - 1 : index + 1;
  
      // Check if newIndex is within bounds
      if (newIndex >= 0 && newIndex < this.page.sections.length) {
        // Swap the positions of the sections
        [this.page.sections[index], this.page.sections[newIndex]] = [
          this.page.sections[newIndex],
          this.page.sections[index],
        ];
      }
    }
  }
  
}
