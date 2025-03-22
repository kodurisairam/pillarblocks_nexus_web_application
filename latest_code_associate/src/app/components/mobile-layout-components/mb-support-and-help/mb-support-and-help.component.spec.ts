import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbSupportAndHelpComponent } from './mb-support-and-help.component';

describe('MbSupportAndHelpComponent', () => {
  let component: MbSupportAndHelpComponent;
  let fixture: ComponentFixture<MbSupportAndHelpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbSupportAndHelpComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbSupportAndHelpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
