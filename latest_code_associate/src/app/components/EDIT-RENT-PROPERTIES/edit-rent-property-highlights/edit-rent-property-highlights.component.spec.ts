import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditRentPropertyHighlightsComponent } from './edit-rent-property-highlights.component';

describe('EditRentPropertyHighlightsComponent', () => {
  let component: EditRentPropertyHighlightsComponent;
  let fixture: ComponentFixture<EditRentPropertyHighlightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditRentPropertyHighlightsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditRentPropertyHighlightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
