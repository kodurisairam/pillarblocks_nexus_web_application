import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbPaymentLoginComponent } from './mb-payment-login.component';

describe('MbPaymentLoginComponent', () => {
  let component: MbPaymentLoginComponent;
  let fixture: ComponentFixture<MbPaymentLoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbPaymentLoginComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbPaymentLoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
