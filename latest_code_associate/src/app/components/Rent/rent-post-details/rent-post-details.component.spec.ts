import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentPostDetailsComponent } from './rent-post-details.component';

describe('RentPostDetailsComponent', () => {
  let component: RentPostDetailsComponent;
  let fixture: ComponentFixture<RentPostDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RentPostDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RentPostDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
