import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyviewLeadsComponent } from './myview-leads.component';

describe('MyviewLeadsComponent', () => {
  let component: MyviewLeadsComponent;
  let fixture: ComponentFixture<MyviewLeadsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MyviewLeadsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MyviewLeadsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
