import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectlocationhighlightsComponent } from './projectlocationhighlights.component';

describe('ProjectlocationhighlightsComponent', () => {
  let component: ProjectlocationhighlightsComponent;
  let fixture: ComponentFixture<ProjectlocationhighlightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProjectlocationhighlightsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectlocationhighlightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
