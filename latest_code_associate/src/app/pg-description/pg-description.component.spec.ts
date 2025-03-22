import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PgDescriptionComponent } from './pg-description.component';

describe('PgDescriptionComponent', () => {
  let component: PgDescriptionComponent;
  let fixture: ComponentFixture<PgDescriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PgDescriptionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PgDescriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
