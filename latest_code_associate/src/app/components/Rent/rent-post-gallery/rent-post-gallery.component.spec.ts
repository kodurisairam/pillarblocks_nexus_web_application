import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentPostGalleryComponent } from './rent-post-gallery.component';

describe('RentPostGalleryComponent', () => {
  let component: RentPostGalleryComponent;
  let fixture: ComponentFixture<RentPostGalleryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RentPostGalleryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RentPostGalleryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
