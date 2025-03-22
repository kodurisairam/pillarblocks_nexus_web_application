import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectSpecificationsComponent } from './project-specifications.component';

describe('ProjectSpecificationsComponent', () => {
  let component: ProjectSpecificationsComponent;
  let fixture: ComponentFixture<ProjectSpecificationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProjectSpecificationsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectSpecificationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
