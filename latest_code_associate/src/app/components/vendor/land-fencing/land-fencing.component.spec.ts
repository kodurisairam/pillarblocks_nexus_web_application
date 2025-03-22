import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LandFencingComponent } from './land-fencing.component';

describe('LandFencingComponent', () => {
  let component: LandFencingComponent;
  let fixture: ComponentFixture<LandFencingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LandFencingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LandFencingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
