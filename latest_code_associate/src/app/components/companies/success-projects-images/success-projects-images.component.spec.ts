import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessProjectsImagesComponent } from './success-projects-images.component';

describe('SuccessProjectsImagesComponent', () => {
  let component: SuccessProjectsImagesComponent;
  let fixture: ComponentFixture<SuccessProjectsImagesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SuccessProjectsImagesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SuccessProjectsImagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
