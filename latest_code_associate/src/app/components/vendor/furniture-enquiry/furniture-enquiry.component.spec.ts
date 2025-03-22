import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FurnitureEnquiryComponent } from './furniture-enquiry.component';

describe('FurnitureEnquiryComponent', () => {
  let component: FurnitureEnquiryComponent;
  let fixture: ComponentFixture<FurnitureEnquiryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FurnitureEnquiryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FurnitureEnquiryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
