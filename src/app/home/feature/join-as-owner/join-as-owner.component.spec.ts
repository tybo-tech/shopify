import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JoinAsOwnerComponent } from './join-as-owner.component';

describe('JoinAsOwnerComponent', () => {
  let component: JoinAsOwnerComponent;
  let fixture: ComponentFixture<JoinAsOwnerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [JoinAsOwnerComponent]
    });
    fixture = TestBed.createComponent(JoinAsOwnerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
