import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShoppingHeroComponent } from './shopping-hero.component';

describe('ShoppingHeroComponent', () => {
  let component: ShoppingHeroComponent;
  let fixture: ComponentFixture<ShoppingHeroComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ShoppingHeroComponent]
    });
    fixture = TestBed.createComponent(ShoppingHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
