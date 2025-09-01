import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageLinkManagerComponent } from './image-link-manager.component';

describe('ImageLinkManagerComponent', () => {
  let component: ImageLinkManagerComponent;
  let fixture: ComponentFixture<ImageLinkManagerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ImageLinkManagerComponent]
    });
    fixture = TestBed.createComponent(ImageLinkManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
