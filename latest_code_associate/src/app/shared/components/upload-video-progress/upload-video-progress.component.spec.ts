import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadVideoProgressComponent } from './upload-video-progress.component';

describe('UploadVideoProgressComponent', () => {
  let component: UploadVideoProgressComponent;
  let fixture: ComponentFixture<UploadVideoProgressComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UploadVideoProgressComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UploadVideoProgressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
