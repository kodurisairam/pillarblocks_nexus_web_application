import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlotAndLandListingsComponent } from './plot-and-land-listings.component';

describe('PlotAndLandListingsComponent', () => {
  let component: PlotAndLandListingsComponent;
  let fixture: ComponentFixture<PlotAndLandListingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlotAndLandListingsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlotAndLandListingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
