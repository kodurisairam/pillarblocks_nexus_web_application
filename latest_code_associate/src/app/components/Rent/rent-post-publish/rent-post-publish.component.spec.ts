import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentPostPublishComponent } from './rent-post-publish.component';

describe('RentPostPublishComponent', () => {
  let component: RentPostPublishComponent;
  let fixture: ComponentFixture<RentPostPublishComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RentPostPublishComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RentPostPublishComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
