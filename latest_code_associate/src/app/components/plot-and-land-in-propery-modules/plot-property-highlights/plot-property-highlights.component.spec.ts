import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlotPropertyHighlightsComponent } from './plot-property-highlights.component';

describe('PlotPropertyHighlightsComponent', () => {
  let component: PlotPropertyHighlightsComponent;
  let fixture: ComponentFixture<PlotPropertyHighlightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlotPropertyHighlightsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlotPropertyHighlightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
