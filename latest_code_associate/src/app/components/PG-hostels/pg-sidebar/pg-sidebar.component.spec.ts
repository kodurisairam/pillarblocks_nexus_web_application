import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PgSidebarComponent } from './pg-sidebar.component';

describe('PgSidebarComponent', () => {
  let component: PgSidebarComponent;
  let fixture: ComponentFixture<PgSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PgSidebarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PgSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
