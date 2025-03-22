import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropertyhighlightsComponent } from './propertyhighlights.component';

describe('PropertyhighlightsComponent', () => {
  let component: PropertyhighlightsComponent;
  let fixture: ComponentFixture<PropertyhighlightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PropertyhighlightsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PropertyhighlightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
