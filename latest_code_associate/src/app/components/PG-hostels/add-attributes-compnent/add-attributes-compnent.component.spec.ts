import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddAttributesCompnentComponent } from './add-attributes-compnent.component';

describe('AddAttributesCompnentComponent', () => {
  let component: AddAttributesCompnentComponent;
  let fixture: ComponentFixture<AddAttributesCompnentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddAttributesCompnentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddAttributesCompnentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
