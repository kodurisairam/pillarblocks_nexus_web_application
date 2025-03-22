import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectadditionalinfoComponent } from './projectadditionalinfo.component';

describe('ProjectadditionalinfoComponent', () => {
  let component: ProjectadditionalinfoComponent;
  let fixture: ComponentFixture<ProjectadditionalinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProjectadditionalinfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectadditionalinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
