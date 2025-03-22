import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditRentPostGalleryComponent } from './edit-rent-post-gallery.component';

describe('EditRentPostGalleryComponent', () => {
  let component: EditRentPostGalleryComponent;
  let fixture: ComponentFixture<EditRentPostGalleryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditRentPostGalleryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditRentPostGalleryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
