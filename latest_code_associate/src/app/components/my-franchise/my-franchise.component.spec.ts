import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyFranchiseComponent } from './my-franchise.component';

describe('MyFranchiseComponent', () => {
  let component: MyFranchiseComponent;
  let fixture: ComponentFixture<MyFranchiseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MyFranchiseComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MyFranchiseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
