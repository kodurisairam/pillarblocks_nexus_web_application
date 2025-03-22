import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditRentPostPublishComponent } from './edit-rent-post-publish.component';

describe('EditRentPostPublishComponent', () => {
  let component: EditRentPostPublishComponent;
  let fixture: ComponentFixture<EditRentPostPublishComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditRentPostPublishComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditRentPostPublishComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
