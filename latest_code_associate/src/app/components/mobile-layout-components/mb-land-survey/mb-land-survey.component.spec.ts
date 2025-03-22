import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbLandSurveyComponent } from './mb-land-survey.component';

describe('MbLandSurveyComponent', () => {
  let component: MbLandSurveyComponent;
  let fixture: ComponentFixture<MbLandSurveyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbLandSurveyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbLandSurveyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
