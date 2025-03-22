import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbSaleComponent } from './mb-sale.component';

describe('MbSaleComponent', () => {
  let component: MbSaleComponent;
  let fixture: ComponentFixture<MbSaleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbSaleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbSaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
