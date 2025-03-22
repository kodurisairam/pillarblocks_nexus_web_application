import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropertylocationComponent } from './propertylocation.component';

describe('PropertylocationComponent', () => {
  let component: PropertylocationComponent;
  let fixture: ComponentFixture<PropertylocationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PropertylocationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PropertylocationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
