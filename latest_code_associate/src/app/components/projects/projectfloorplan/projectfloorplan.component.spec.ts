import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectfloorplanComponent } from './projectfloorplan.component';

describe('ProjectfloorplanComponent', () => {
  let component: ProjectfloorplanComponent;
  let fixture: ComponentFixture<ProjectfloorplanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProjectfloorplanComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectfloorplanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
