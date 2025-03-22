import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropertyModulesComponent } from './property-modules.component';

describe('PropertyModulesComponent', () => {
  let component: PropertyModulesComponent;
  let fixture: ComponentFixture<PropertyModulesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PropertyModulesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PropertyModulesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
