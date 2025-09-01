import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShoppingBrandsImagesComponent } from './shopping-brands-images.component';

describe('ShoppingBrandsImagesComponent', () => {
  let component: ShoppingBrandsImagesComponent;
  let fixture: ComponentFixture<ShoppingBrandsImagesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ShoppingBrandsImagesComponent]
    });
    fixture = TestBed.createComponent(ShoppingBrandsImagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
