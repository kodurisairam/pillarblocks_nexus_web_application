import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditRentPostLocationComponent } from './edit-rent-post-location.component';

describe('EditRentPostLocationComponent', () => {
  let component: EditRentPostLocationComponent;
  let fixture: ComponentFixture<EditRentPostLocationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditRentPostLocationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditRentPostLocationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
