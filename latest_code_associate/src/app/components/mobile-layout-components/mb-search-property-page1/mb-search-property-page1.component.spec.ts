import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbSearchPropertyPage1Component } from './mb-search-property-page1.component';

describe('MbSearchPropertyPage1Component', () => {
  let component: MbSearchPropertyPage1Component;
  let fixture: ComponentFixture<MbSearchPropertyPage1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbSearchPropertyPage1Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbSearchPropertyPage1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
