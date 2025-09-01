import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StripComponent } from './strip.component';

describe('StripComponent', () => {
  let component: StripComponent;
  let fixture: ComponentFixture<StripComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StripComponent]
    });
    fixture = TestBed.createComponent(StripComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
