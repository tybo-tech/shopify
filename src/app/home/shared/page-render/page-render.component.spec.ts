import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageRenderComponent } from './page-render.component';

describe('PageRenderComponent', () => {
  let component: PageRenderComponent;
  let fixture: ComponentFixture<PageRenderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PageRenderComponent]
    });
    fixture = TestBed.createComponent(PageRenderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
