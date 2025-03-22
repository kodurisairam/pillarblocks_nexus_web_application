import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbCibilComponent } from './mb-cibil.component';

describe('MbCibilComponent', () => {
  let component: MbCibilComponent;
  let fixture: ComponentFixture<MbCibilComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbCibilComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbCibilComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
