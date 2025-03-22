import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlotSidebarComponent } from './plot-sidebar.component';

describe('PlotSidebarComponent', () => {
  let component: PlotSidebarComponent;
  let fixture: ComponentFixture<PlotSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlotSidebarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlotSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
