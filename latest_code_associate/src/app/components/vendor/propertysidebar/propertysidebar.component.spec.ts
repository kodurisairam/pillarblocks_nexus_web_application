import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropertysidebarComponent } from './propertysidebar.component';

describe('PropertysidebarComponent', () => {
  let component: PropertysidebarComponent;
  let fixture: ComponentFixture<PropertysidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PropertysidebarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PropertysidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
