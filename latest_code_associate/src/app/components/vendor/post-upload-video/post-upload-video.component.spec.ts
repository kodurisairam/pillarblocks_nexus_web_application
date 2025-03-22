import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostUploadVideoComponent } from './post-upload-video.component';

describe('PostUploadVideoComponent', () => {
  let component: PostUploadVideoComponent;
  let fixture: ComponentFixture<PostUploadVideoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostUploadVideoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PostUploadVideoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
