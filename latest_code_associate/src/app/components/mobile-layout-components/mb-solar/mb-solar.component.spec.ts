import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbSolarComponent } from './mb-solar.component';

describe('MbSolarComponent', () => {
  let component: MbSolarComponent;
  let fixture: ComponentFixture<MbSolarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbSolarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbSolarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
