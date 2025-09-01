import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionH1Component } from './section-h1.component';

describe('SectionH1Component', () => {
  let component: SectionH1Component;
  let fixture: ComponentFixture<SectionH1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SectionH1Component]
    });
    fixture = TestBed.createComponent(SectionH1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
