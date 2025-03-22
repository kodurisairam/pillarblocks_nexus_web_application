import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentPostVideoComponent } from './rent-post-video.component';

describe('RentPostVideoComponent', () => {
  let component: RentPostVideoComponent;
  let fixture: ComponentFixture<RentPostVideoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RentPostVideoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RentPostVideoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
