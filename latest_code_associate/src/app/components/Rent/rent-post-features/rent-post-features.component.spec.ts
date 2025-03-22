import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentPostFeaturesComponent } from './rent-post-features.component';

describe('RentPostFeaturesComponent', () => {
  let component: RentPostFeaturesComponent;
  let fixture: ComponentFixture<RentPostFeaturesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RentPostFeaturesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RentPostFeaturesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
