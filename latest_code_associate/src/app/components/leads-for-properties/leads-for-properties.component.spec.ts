import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadsForPropertiesComponent } from './leads-for-properties.component';

describe('LeadsForPropertiesComponent', () => {
  let component: LeadsForPropertiesComponent;
  let fixture: ComponentFixture<LeadsForPropertiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LeadsForPropertiesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeadsForPropertiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
