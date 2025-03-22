import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForgotPasswordMblComponent } from './forgot-password-mbl.component';

describe('ForgotPasswordMblComponent', () => {
  let component: ForgotPasswordMblComponent;
  let fixture: ComponentFixture<ForgotPasswordMblComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ForgotPasswordMblComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ForgotPasswordMblComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
