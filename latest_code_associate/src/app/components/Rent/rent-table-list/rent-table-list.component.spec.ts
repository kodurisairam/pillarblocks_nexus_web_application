import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentTableListComponent } from './rent-table-list.component';

describe('RentTableListComponent', () => {
  let component: RentTableListComponent;
  let fixture: ComponentFixture<RentTableListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RentTableListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RentTableListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
