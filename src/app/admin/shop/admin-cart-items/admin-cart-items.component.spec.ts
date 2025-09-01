import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminCartItemsComponent } from './admin-cart-items.component';

describe('AdminCartItemsComponent', () => {
  let component: AdminCartItemsComponent;
  let fixture: ComponentFixture<AdminCartItemsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdminCartItemsComponent]
    });
    fixture = TestBed.createComponent(AdminCartItemsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
