import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeaturedCategoriesBettaComponent } from './featured-categories-betta.component';

describe('FeaturedCategoriesBettaComponent', () => {
  let component: FeaturedCategoriesBettaComponent;
  let fixture: ComponentFixture<FeaturedCategoriesBettaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FeaturedCategoriesBettaComponent]
    });
    fixture = TestBed.createComponent(FeaturedCategoriesBettaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
