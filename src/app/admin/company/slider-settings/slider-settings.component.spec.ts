import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SliderSettingsComponent } from './slider-settings.component';

describe('SliderSettingsComponent', () => {
  let component: SliderSettingsComponent;
  let fixture: ComponentFixture<SliderSettingsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SliderSettingsComponent]
    });
    fixture = TestBed.createComponent(SliderSettingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
