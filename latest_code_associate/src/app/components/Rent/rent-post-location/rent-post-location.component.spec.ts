import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentPostLocationComponent } from './rent-post-location.component';

describe('RentPostLocationComponent', () => {
  let component: RentPostLocationComponent;
  let fixture: ComponentFixture<RentPostLocationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RentPostLocationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RentPostLocationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
