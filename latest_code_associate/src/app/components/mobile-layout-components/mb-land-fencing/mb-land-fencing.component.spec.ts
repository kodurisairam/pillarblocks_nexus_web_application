import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbLandFencingComponent } from './mb-land-fencing.component';

describe('MbLandFencingComponent', () => {
  let component: MbLandFencingComponent;
  let fixture: ComponentFixture<MbLandFencingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbLandFencingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbLandFencingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
