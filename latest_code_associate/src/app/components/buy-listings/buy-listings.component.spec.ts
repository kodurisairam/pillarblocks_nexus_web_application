import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuyListingsComponent } from './buy-listings.component';

describe('BuyListingsComponent', () => {
  let component: BuyListingsComponent;
  let fixture: ComponentFixture<BuyListingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BuyListingsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BuyListingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
