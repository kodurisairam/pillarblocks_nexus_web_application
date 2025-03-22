import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentSidebarComponent } from './rent-sidebar.component';

describe('RentSidebarComponent', () => {
  let component: RentSidebarComponent;
  let fixture: ComponentFixture<RentSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RentSidebarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RentSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
