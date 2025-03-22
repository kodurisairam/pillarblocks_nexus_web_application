import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PgFeauturesComponent } from './pg-feautures.component';

describe('PgFeauturesComponent', () => {
  let component: PgFeauturesComponent;
  let fixture: ComponentFixture<PgFeauturesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PgFeauturesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PgFeauturesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
