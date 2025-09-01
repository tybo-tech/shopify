import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionH2Component } from './section-h2.component';

describe('SectionH2Component', () => {
  let component: SectionH2Component;
  let fixture: ComponentFixture<SectionH2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SectionH2Component]
    });
    fixture = TestBed.createComponent(SectionH2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
