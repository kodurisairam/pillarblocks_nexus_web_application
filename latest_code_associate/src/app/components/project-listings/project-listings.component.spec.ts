import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectListingsComponent } from './project-listings.component';

describe('ProjectListingsComponent', () => {
  let component: ProjectListingsComponent;
  let fixture: ComponentFixture<ProjectListingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProjectListingsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectListingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
