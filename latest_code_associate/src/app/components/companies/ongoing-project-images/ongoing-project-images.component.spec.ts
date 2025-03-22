import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OngoingProjectImagesComponent } from './ongoing-project-images.component';

describe('OngoingProjectImagesComponent', () => {
  let component: OngoingProjectImagesComponent;
  let fixture: ComponentFixture<OngoingProjectImagesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OngoingProjectImagesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OngoingProjectImagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
