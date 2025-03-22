import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbCctvEnquiryComponent } from './mb-cctv-enquiry.component';

describe('MbCctvEnquiryComponent', () => {
  let component: MbCctvEnquiryComponent;
  let fixture: ComponentFixture<MbCctvEnquiryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbCctvEnquiryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbCctvEnquiryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
