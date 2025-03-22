import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddsuccessfulprojectComponent } from './addsuccessfulproject.component';

describe('AddsuccessfulprojectComponent', () => {
  let component: AddsuccessfulprojectComponent;
  let fixture: ComponentFixture<AddsuccessfulprojectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddsuccessfulprojectComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddsuccessfulprojectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
