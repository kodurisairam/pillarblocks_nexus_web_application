import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbCitySearchComponent } from './mb-city-search.component';

describe('MbCitySearchComponent', () => {
  let component: MbCitySearchComponent;
  let fixture: ComponentFixture<MbCitySearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbCitySearchComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbCitySearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
