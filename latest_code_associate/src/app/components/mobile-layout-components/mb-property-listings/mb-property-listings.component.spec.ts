import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbPropertyListingsComponent } from './mb-property-listings.component';

describe('MbPropertyListingsComponent', () => {
  let component: MbPropertyListingsComponent;
  let fixture: ComponentFixture<MbPropertyListingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbPropertyListingsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbPropertyListingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
