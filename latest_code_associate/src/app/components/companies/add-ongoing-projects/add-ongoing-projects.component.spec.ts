import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddOngoingProjectsComponent } from './add-ongoing-projects.component';

describe('AddOngoingProjectsComponent', () => {
  let component: AddOngoingProjectsComponent;
  let fixture: ComponentFixture<AddOngoingProjectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddOngoingProjectsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddOngoingProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
