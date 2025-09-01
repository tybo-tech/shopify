import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeatureIntro1Component } from './feature-intro1.component';

describe('FeatureIntro1Component', () => {
  let component: FeatureIntro1Component;
  let fixture: ComponentFixture<FeatureIntro1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FeatureIntro1Component]
    });
    fixture = TestBed.createComponent(FeatureIntro1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
