import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CatergoryDropDownComponent } from './catergory-drop-down.component';

describe('CatergoryDropDownComponent', () => {
  let component: CatergoryDropDownComponent;
  let fixture: ComponentFixture<CatergoryDropDownComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CatergoryDropDownComponent]
    });
    fixture = TestBed.createComponent(CatergoryDropDownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
