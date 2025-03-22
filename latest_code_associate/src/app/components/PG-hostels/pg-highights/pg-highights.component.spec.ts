import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PgHighightsComponent } from './pg-highights.component';

describe('PgHighightsComponent', () => {
  let component: PgHighightsComponent;
  let fixture: ComponentFixture<PgHighightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PgHighightsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PgHighightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
