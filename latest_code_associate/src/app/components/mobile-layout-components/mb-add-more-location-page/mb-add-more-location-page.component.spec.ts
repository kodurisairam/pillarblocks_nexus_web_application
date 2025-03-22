import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbAddMoreLocationPageComponent } from './mb-add-more-location-page.component';

describe('MbAddMoreLocationPageComponent', () => {
  let component: MbAddMoreLocationPageComponent;
  let fixture: ComponentFixture<MbAddMoreLocationPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbAddMoreLocationPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbAddMoreLocationPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
