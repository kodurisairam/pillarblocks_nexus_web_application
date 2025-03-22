import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbChoosePlansComponent } from './mb-choose-plans.component';

describe('MbChoosePlansComponent', () => {
  let component: MbChoosePlansComponent;
  let fixture: ComponentFixture<MbChoosePlansComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbChoosePlansComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbChoosePlansComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
