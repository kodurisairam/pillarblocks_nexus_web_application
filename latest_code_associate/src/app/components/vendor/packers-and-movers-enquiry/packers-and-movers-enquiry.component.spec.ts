import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackersAndMoversEnquiryComponent } from './packers-and-movers-enquiry.component';

describe('PackersAndMoversEnquiryComponent', () => {
  let component: PackersAndMoversEnquiryComponent;
  let fixture: ComponentFixture<PackersAndMoversEnquiryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PackersAndMoversEnquiryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackersAndMoversEnquiryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
