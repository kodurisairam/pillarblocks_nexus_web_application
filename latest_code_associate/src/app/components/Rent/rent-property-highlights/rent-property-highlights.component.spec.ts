import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentPropertyHighlightsComponent } from './rent-property-highlights.component';

describe('RentPropertyHighlightsComponent', () => {
  let component: RentPropertyHighlightsComponent;
  let fixture: ComponentFixture<RentPropertyHighlightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RentPropertyHighlightsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RentPropertyHighlightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
