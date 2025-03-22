import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditRentPostFeaturesComponent } from './edit-rent-post-features.component';

describe('EditRentPostFeaturesComponent', () => {
  let component: EditRentPostFeaturesComponent;
  let fixture: ComponentFixture<EditRentPostFeaturesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditRentPostFeaturesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditRentPostFeaturesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
