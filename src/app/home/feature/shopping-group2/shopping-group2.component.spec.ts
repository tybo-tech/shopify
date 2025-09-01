import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShoppingGroup2Component } from './shopping-group2.component';

describe('ShoppingGroup2Component', () => {
  let component: ShoppingGroup2Component;
  let fixture: ComponentFixture<ShoppingGroup2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ShoppingGroup2Component]
    });
    fixture = TestBed.createComponent(ShoppingGroup2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
