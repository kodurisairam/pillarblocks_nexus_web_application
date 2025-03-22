import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbLoansComponent } from './mb-loans.component';

describe('MbLoansComponent', () => {
  let component: MbLoansComponent;
  let fixture: ComponentFixture<MbLoansComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbLoansComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbLoansComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
