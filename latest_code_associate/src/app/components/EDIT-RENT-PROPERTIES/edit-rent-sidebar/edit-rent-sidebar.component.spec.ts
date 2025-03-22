import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditRentSidebarComponent } from './edit-rent-sidebar.component';

describe('EditRentSidebarComponent', () => {
  let component: EditRentSidebarComponent;
  let fixture: ComponentFixture<EditRentSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditRentSidebarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditRentSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
