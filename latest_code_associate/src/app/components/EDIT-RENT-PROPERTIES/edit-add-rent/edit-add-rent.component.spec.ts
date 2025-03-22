import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditAddRentComponent } from './edit-add-rent.component';

describe('EditAddRentComponent', () => {
  let component: EditAddRentComponent;
  let fixture: ComponentFixture<EditAddRentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditAddRentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditAddRentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
