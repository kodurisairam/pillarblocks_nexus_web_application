import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostFeaturesComponent } from './post-features.component';

describe('PostFeaturesComponent', () => {
  let component: PostFeaturesComponent;
  let fixture: ComponentFixture<PostFeaturesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostFeaturesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PostFeaturesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
