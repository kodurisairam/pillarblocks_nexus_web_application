import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PgGalleryComponent } from './pg-gallery.component';

describe('PgGalleryComponent', () => {
  let component: PgGalleryComponent;
  let fixture: ComponentFixture<PgGalleryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PgGalleryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PgGalleryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
