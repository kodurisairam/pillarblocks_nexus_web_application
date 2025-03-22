import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LandSurveyComponent } from './land-survey.component';

describe('LandSurveyComponent', () => {
  let component: LandSurveyComponent;
  let fixture: ComponentFixture<LandSurveyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LandSurveyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LandSurveyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
