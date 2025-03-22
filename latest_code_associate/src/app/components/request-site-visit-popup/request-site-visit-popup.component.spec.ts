import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestSiteVisitPopupComponent } from './request-site-visit-popup.component';

describe('RequestSiteVisitPopupComponent', () => {
  let component: RequestSiteVisitPopupComponent;
  let fixture: ComponentFixture<RequestSiteVisitPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RequestSiteVisitPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RequestSiteVisitPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
