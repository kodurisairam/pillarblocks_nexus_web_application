import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PgHostelListComponent } from './pg-hostel-list.component';

describe('PgHostelListComponent', () => {
  let component: PgHostelListComponent;
  let fixture: ComponentFixture<PgHostelListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PgHostelListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PgHostelListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
