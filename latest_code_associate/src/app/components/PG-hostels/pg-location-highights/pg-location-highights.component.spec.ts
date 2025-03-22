import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PgLocationHighightsComponent } from './pg-location-highights.component';

describe('PgLocationHighightsComponent', () => {
  let component: PgLocationHighightsComponent;
  let fixture: ComponentFixture<PgLocationHighightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PgLocationHighightsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PgLocationHighightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
