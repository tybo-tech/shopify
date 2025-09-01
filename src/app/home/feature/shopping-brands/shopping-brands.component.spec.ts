import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShoppingBrandsComponent } from './shopping-brands.component';

describe('ShoppingBrandsComponent', () => {
  let component: ShoppingBrandsComponent;
  let fixture: ComponentFixture<ShoppingBrandsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ShoppingBrandsComponent]
    });
    fixture = TestBed.createComponent(ShoppingBrandsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
