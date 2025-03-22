import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadsForProjectsComponent } from './leads-for-projects.component';

describe('LeadsForProjectsComponent', () => {
  let component: LeadsForProjectsComponent;
  let fixture: ComponentFixture<LeadsForProjectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LeadsForProjectsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeadsForProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
