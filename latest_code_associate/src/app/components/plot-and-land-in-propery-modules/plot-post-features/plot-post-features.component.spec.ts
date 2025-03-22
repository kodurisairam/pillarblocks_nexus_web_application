import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlotPostFeaturesComponent } from './plot-post-features.component';

describe('PlotPostFeaturesComponent', () => {
  let component: PlotPostFeaturesComponent;
  let fixture: ComponentFixture<PlotPostFeaturesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlotPostFeaturesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlotPostFeaturesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
