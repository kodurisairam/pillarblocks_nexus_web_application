import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlotPostLocationComponent } from './plot-post-location.component';

describe('PlotPostLocationComponent', () => {
  let component: PlotPostLocationComponent;
  let fixture: ComponentFixture<PlotPostLocationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlotPostLocationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlotPostLocationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
