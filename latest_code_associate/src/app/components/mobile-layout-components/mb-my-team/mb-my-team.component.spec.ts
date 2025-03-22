import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbMyTeamComponent } from './mb-my-team.component';

describe('MbMyTeamComponent', () => {
  let component: MbMyTeamComponent;
  let fixture: ComponentFixture<MbMyTeamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbMyTeamComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbMyTeamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
