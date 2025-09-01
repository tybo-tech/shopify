import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsCardListComponent } from './products-card-list.component';

describe('ProductsCardListComponent', () => {
  let component: ProductsCardListComponent;
  let fixture: ComponentFixture<ProductsCardListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProductsCardListComponent]
    });
    fixture = TestBed.createComponent(ProductsCardListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
