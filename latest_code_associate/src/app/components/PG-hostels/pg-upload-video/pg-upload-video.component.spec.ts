import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PgUploadVideoComponent } from './pg-upload-video.component';

describe('PgUploadVideoComponent', () => {
  let component: PgUploadVideoComponent;
  let fixture: ComponentFixture<PgUploadVideoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PgUploadVideoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PgUploadVideoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
