import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InteriorEnquiryComponent } from './interior-enquiry.component';

describe('InteriorEnquiryComponent', () => {
  let component: InteriorEnquiryComponent;
  let fixture: ComponentFixture<InteriorEnquiryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InteriorEnquiryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InteriorEnquiryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
