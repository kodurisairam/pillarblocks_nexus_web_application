import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddPlotAndLandComponent } from './add-plot-and-land.component';

describe('AddPlotAndLandComponent', () => {
  let component: AddPlotAndLandComponent;
  let fixture: ComponentFixture<AddPlotAndLandComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddPlotAndLandComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddPlotAndLandComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
