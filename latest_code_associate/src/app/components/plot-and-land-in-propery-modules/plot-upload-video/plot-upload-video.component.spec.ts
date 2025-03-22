import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlotUploadVideoComponent } from './plot-upload-video.component';

describe('PlotUploadVideoComponent', () => {
  let component: PlotUploadVideoComponent;
  let fixture: ComponentFixture<PlotUploadVideoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlotUploadVideoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlotUploadVideoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
