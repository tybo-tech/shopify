import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShoppingGroup1Component } from './shopping-group1.component';

describe('ShoppingGroup1Component', () => {
  let component: ShoppingGroup1Component;
  let fixture: ComponentFixture<ShoppingGroup1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ShoppingGroup1Component]
    });
    fixture = TestBed.createComponent(ShoppingGroup1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
