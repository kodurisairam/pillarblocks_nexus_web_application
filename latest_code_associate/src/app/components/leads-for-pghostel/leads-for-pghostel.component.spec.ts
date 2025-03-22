import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadsForPghostelComponent } from './leads-for-pghostel.component';

describe('LeadsForPghostelComponent', () => {
  let component: LeadsForPghostelComponent;
  let fixture: ComponentFixture<LeadsForPghostelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LeadsForPghostelComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeadsForPghostelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
