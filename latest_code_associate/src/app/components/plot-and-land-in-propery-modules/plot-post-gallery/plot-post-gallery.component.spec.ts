import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlotPostGalleryComponent } from './plot-post-gallery.component';

describe('PlotPostGalleryComponent', () => {
  let component: PlotPostGalleryComponent;
  let fixture: ComponentFixture<PlotPostGalleryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlotPostGalleryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlotPostGalleryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
