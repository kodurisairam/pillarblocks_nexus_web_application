import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlotPropertyLocationHighlightsComponent } from './plot-property-location-highlights.component';

describe('PlotPropertyLocationHighlightsComponent', () => {
  let component: PlotPropertyLocationHighlightsComponent;
  let fixture: ComponentFixture<PlotPropertyLocationHighlightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlotPropertyLocationHighlightsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlotPropertyLocationHighlightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
