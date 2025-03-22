import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbMyPropertiesComponent } from './mb-my-properties.component';

describe('MbMyPropertiesComponent', () => {
  let component: MbMyPropertiesComponent;
  let fixture: ComponentFixture<MbMyPropertiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbMyPropertiesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbMyPropertiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
