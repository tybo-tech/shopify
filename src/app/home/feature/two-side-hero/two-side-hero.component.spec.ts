import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TwoSideHeroComponent } from './two-side-hero.component';

describe('TwoSideHeroComponent', () => {
  let component: TwoSideHeroComponent;
  let fixture: ComponentFixture<TwoSideHeroComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TwoSideHeroComponent]
    });
    fixture = TestBed.createComponent(TwoSideHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
