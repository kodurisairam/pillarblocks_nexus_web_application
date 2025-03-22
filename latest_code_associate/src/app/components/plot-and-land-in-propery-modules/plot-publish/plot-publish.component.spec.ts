import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlotPublishComponent } from './plot-publish.component';

describe('PlotPublishComponent', () => {
  let component: PlotPublishComponent;
  let fixture: ComponentFixture<PlotPublishComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlotPublishComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlotPublishComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
