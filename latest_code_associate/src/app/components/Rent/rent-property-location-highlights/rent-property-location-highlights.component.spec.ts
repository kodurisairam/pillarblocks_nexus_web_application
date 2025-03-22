import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentPropertyLocationHighlightsComponent } from './rent-property-location-highlights.component';

describe('RentPropertyLocationHighlightsComponent', () => {
  let component: RentPropertyLocationHighlightsComponent;
  let fixture: ComponentFixture<RentPropertyLocationHighlightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RentPropertyLocationHighlightsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RentPropertyLocationHighlightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
