import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbProfileEditComponent } from './mb-profile-edit.component';

describe('MbProfileEditComponent', () => {
  let component: MbProfileEditComponent;
  let fixture: ComponentFixture<MbProfileEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbProfileEditComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbProfileEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
