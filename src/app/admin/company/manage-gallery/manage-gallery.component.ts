import { Component } from '@angular/core';
import { Companies } from 'src/schema';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { COMPANY_ID } from 'src/settings';

@Component({
    selector: 'app-manage-gallery',
    templateUrl: './manage-gallery.component.html',
    styleUrls: ['./manage-gallery.component.scss'],
    standalone: false
})
export class ManageGalleryComponent {
  company?: Companies;
  constructor(private crudService: CrudService) {
    crudService.get('companies', COMPANY_ID).subscribe((data) => {
      this.company = data;
      if (this.company && !this.company.metadata) this.company.metadata = {};
      if (this.company && Array.isArray(this.company.metadata))
        this.company.metadata = { images: [] };
    });
  }
  save() {
    this.company &&
      this.crudService
        .update('companies', COMPANY_ID, this.company)
        .subscribe((data) => {
          this.company = data;
        });
  }
  add(url = '', alt = '') {
    if (this.company) {
      if (!this.company.metadata.images) this.company.metadata.images = [];
      this.company.metadata.images.push({ url, alt });
    }
  }
  addToLogos(url = '', alt = '') {
    if (this.company) {
      if (!this.company.metadata.logos) this.company.metadata.logos = [];
      this.company.metadata.logos.push({ url, alt });
    }
  }
}
