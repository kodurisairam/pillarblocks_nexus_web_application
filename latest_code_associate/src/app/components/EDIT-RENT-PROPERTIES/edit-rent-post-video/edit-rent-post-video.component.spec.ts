import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditRentPostVideoComponent } from './edit-rent-post-video.component';

describe('EditRentPostVideoComponent', () => {
  let component: EditRentPostVideoComponent;
  let fixture: ComponentFixture<EditRentPostVideoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditRentPostVideoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditRentPostVideoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
