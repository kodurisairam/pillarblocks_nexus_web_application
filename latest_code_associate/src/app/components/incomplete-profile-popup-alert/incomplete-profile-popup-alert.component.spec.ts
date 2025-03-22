import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncompleteProfilePopupAlertComponent } from './incomplete-profile-popup-alert.component';

describe('IncompleteProfilePopupAlertComponent', () => {
  let component: IncompleteProfilePopupAlertComponent;
  let fixture: ComponentFixture<IncompleteProfilePopupAlertComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IncompleteProfilePopupAlertComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IncompleteProfilePopupAlertComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
