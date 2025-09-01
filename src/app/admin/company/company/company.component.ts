import { Component } from '@angular/core';
import { Companies } from 'src/schema';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { UxService } from 'src/services/UxService';
import { COMPANY_ID, VARIATION_TYPES } from 'src/settings';
import { IPage, ISection, createSlug } from 'src/utils.models';

@Component({
    selector: 'app-company',
    templateUrl: './company.component.html',
    styleUrls: ['./company.component.scss'],
    standalone: false
})
export class CompanyComponent {
  company?: Companies;
  VARIATION_TYPES = VARIATION_TYPES;

  constructor(private crudService: CrudService, private uxService: UxService) {
    crudService.get('companies', COMPANY_ID).subscribe((data) => {
      this.company = data;
      if (this.company) {
        this.initMetadata();
      }
    });
  }
  initMetadata() {
    if (this.company) {
      if (!this.company.metadata) this.company.metadata = {};
      if (!this.company.metadata.deliveryFeesTypes)
        this.company.metadata.deliveryFeesTypes = [];
      if (!this.company.metadata.deliveryFees)
        this.company.metadata.deliveryFees = [
          { min: 0, max: 5, value: 100 },
          { min: 6, max: 15, value: 150 },
          { min: 16, max: 35, value: 250 },
        ];
      if (!this.company.metadata.varations)
        this.company.metadata.varations = [];
    }
  }
  save() {
    this.company &&
      this.crudService
        .update('companies', COMPANY_ID, this.company)
        .subscribe((data) => {
          this.company = data;
          this.uxService.toast('Changes saved successfully');
        });
  }

  add(
    id = '',
    name = '',
    link = '',
    showOnNav = 'Yes',
    sections: ISection[] = []
  ) {
    if (this.company) {
      if (!this.company.metadata.pages) this.company.metadata.pages = [];
      this.company.metadata.pages.push({ id, name, sections, link, showOnNav });
    }
  }
  getSlug(page: IPage) {
    page.id = createSlug(page.name);
    console.log(this.company?.metadata.pages);
  }
  addOption() {
    this.company &&
      this.company.metadata.deliveryFees?.push({ min: 0, max: 5, value: 100 });
  }
  addOptionType() {
    this.company &&
      this.company.metadata.deliveryFeesTypes?.push({
        id: this.getID(),
        name: '',
        price: 100,
      });
  }
  getID(): string {
    return Math.random().toString(36).substr(2, 9);
  }
  addVariation() {
    this.company &&
      this.company.metadata.varations?.push({
        name: '',
        type: '',
        options: [],
      });
  }

  delete(field: 'varations' | 'deliveryFees', index: number) {
    if (!this.company) return;
    const { varations, deliveryFees } = this.company.metadata;
    switch (field) {
      case 'varations': {
        varations?.splice(index, 1);
        break;
      }
      case 'deliveryFees': {
        deliveryFees?.splice(index, 1);
        break;
      }
    }
  }
  moveUp(index: number) {
    if (this.company && this.company.metadata.pages) {
      if (index > 0) {
        const temp = this.company.metadata.pages[index];
        this.company.metadata.pages[index] =
          this.company.metadata.pages[index - 1];
        this.company.metadata.pages[index - 1] = temp;
      }
    }
  }
}
