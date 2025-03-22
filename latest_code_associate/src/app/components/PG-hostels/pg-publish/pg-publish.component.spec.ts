import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PgPublishComponent } from './pg-publish.component';

describe('PgPublishComponent', () => {
  let component: PgPublishComponent;
  let fixture: ComponentFixture<PgPublishComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PgPublishComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PgPublishComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
