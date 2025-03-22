import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlotPostDetailsComponent } from './plot-post-details.component';

describe('PlotPostDetailsComponent', () => {
  let component: PlotPostDetailsComponent;
  let fixture: ComponentFixture<PlotPostDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlotPostDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlotPostDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
