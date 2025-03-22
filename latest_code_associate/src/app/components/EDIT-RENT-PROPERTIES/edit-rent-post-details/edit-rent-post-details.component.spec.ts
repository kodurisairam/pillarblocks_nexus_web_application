import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditRentPostDetailsComponent } from './edit-rent-post-details.component';

describe('EditRentPostDetailsComponent', () => {
  let component: EditRentPostDetailsComponent;
  let fixture: ComponentFixture<EditRentPostDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditRentPostDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditRentPostDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
