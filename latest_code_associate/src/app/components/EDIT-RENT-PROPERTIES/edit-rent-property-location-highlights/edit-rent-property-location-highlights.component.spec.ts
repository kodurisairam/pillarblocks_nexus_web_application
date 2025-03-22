import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditRentPropertyLocationHighlightsComponent } from './edit-rent-property-location-highlights.component';

describe('EditRentPropertyLocationHighlightsComponent', () => {
  let component: EditRentPropertyLocationHighlightsComponent;
  let fixture: ComponentFixture<EditRentPropertyLocationHighlightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditRentPropertyLocationHighlightsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditRentPropertyLocationHighlightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
